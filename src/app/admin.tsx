import { useEffect, useState } from 'react';

import { Body, Button, Card, Field, Heading, Screen } from '@/components/ui';
import { CONTACT_LINKS, type ContactPage } from '@/content/links';
import { useContact } from '@/lib/contact';
import { isWebUrl } from '@/lib/open-link';
import { supabase } from '@/lib/supabase';

type Access = 'loading' | 'signed-out' | 'not-admin' | 'admin' | 'error';
type Message = { text: string; error?: boolean } | null;

const errorText = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Try again.';

function StatusMessage({ message }: { message: Message }) {
  return message && <Body tone={message.error ? 'danger' : 'text'}>{message.text}</Body>;
}

export default function AdminScreen() {
  if (!supabase) {
    return (
      <Screen>
        <Card>
          <Heading>Not set up yet</Heading>
          <Body>Add your Supabase settings to use the admin tools. The README has the steps.</Body>
        </Card>
      </Screen>
    );
  }
  return <AdminGate client={supabase} />;
}

type Client = NonNullable<typeof supabase>;

function AdminGate({ client }: { client: Client }) {
  const [access, setAccess] = useState<Access>('loading');
  const [initialPage, setInitialPage] = useState<ContactPage | null>(null);
  const [attempt, setAttempt] = useState(0);
  const { page, refresh } = useContact();

  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await client.auth.getSession();
      if (!data.session) return active && setAccess('signed-out');
      // The server checks this again on every save and send; here it only picks the screen.
      const { data: isAdmin, error } = await client.rpc('is_admin');
      if (error) return active && setAccess('error');
      if (!isAdmin) return active && setAccess('not-admin');
      // Edit the live page, never a cached copy that could undo newer changes.
      const loaded = await refresh();
      if (active) setAccess(loaded ? 'admin' : 'error');
    })().catch(() => active && setAccess('error'));
    return () => {
      active = false;
    };
  }, [client, attempt, refresh]);

  if (access === 'admin' && !initialPage) setInitialPage(page);

  const retry = () => {
    setAccess('loading');
    setInitialPage(null);
    setAttempt((value) => value + 1);
  };
  const signOut = async () => {
    await client.auth.signOut({ scope: 'local' });
    retry();
  };

  if (access === 'signed-out') return <SignIn client={client} onSignedIn={retry} />;
  if (access === 'admin' && initialPage) {
    return <AdminTools client={client} initialPage={initialPage} onSignOut={signOut} />;
  }
  return (
    <Screen>
      <Card>
        {access === 'error' ? (
          <>
            <Body tone="danger">Could not load the admin tools. Check your connection.</Body>
            <Button label="Try again" onPress={retry} />
          </>
        ) : access === 'not-admin' ? (
          <>
            <Body tone="danger">This account is not an admin.</Body>
            <Button label="Sign out" onPress={signOut} />
          </>
        ) : (
          <Body>Loading…</Body>
        )}
      </Card>
    </Screen>
  );
}

function SignIn({ client, onSignedIn }: { client: Client; onSignedIn: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const signIn = async () => {
    setBusy(true);
    setMessage(null);
    const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setMessage({ text: error.message, error: true });
    else onSignedIn();
  };

  return (
    <Screen>
      <Card>
        <Heading>Admin sign in</Heading>
        <Body>For the team that runs events. You don’t need an account to use the app.</Body>
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={() => {
            if (!busy && email && password) signIn();
          }}
        />
        <StatusMessage message={message} />
        <Button label="Sign in" disabled={busy || !email || !password} onPress={signIn} />
      </Card>
    </Screen>
  );
}

function AdminTools({
  client,
  initialPage,
  onSignOut,
}: {
  client: Client;
  initialPage: ContactPage;
  onSignOut: () => void;
}) {
  const { announcement, refresh } = useContact();
  const [saved, setSaved] = useState(initialPage);
  const [draft, setDraft] = useState(initialPage);
  const [saveMessage, setSaveMessage] = useState<Message>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [sendMessage, setSendMessage] = useState<Message>(null);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [clearMessage, setClearMessage] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const save = async () => {
    const page: ContactPage = {
      eventTitle: draft.eventTitle.trim(),
      eventUrl: draft.eventUrl.trim(),
      links: { ...draft.links },
    };
    for (const { key } of CONTACT_LINKS) page.links[key] = page.links[key].trim();

    const invalid = [
      { label: 'Live event link', url: page.eventUrl },
      ...CONTACT_LINKS.map(({ key, label }) => ({ label, url: page.links[key] })),
    ].find(({ url }) => url && !isWebUrl(url));
    if (invalid) {
      setSaveMessage({ text: `${invalid.label} must start with https://`, error: true });
      return;
    }

    setBusy(true);
    const { error } = await client
      .from('contact_page')
      .upsert({ id: 1, event_title: page.eventTitle, event_url: page.eventUrl, links: page.links });
    setBusy(false);
    if (error) {
      setSaveMessage({ text: error.message, error: true });
      return;
    }
    setSaved(page);
    setDraft(page);
    setSaveMessage({ text: 'Saved. The contact page is live.' });
    refresh();
  };

  const send = async () => {
    setConfirming(false);
    setBusy(true);
    setSendMessage(null);
    setClearMessage(null);
    try {
      const { data, error } = await client.functions.invoke('send-notification', {
        body: { title: title.trim(), body: body.trim() },
      });
      if (error) {
        const detail = await error.context?.json?.().catch(() => null);
        throw new Error(detail?.error ?? error.message);
      }
      setTitle('');
      setBody('');
      setSendMessage({
        text: `Sent to ${data.sent} ${data.sent === 1 ? 'device' : 'devices'}.${data.failed ? ` ${data.failed} failed.` : ''}`,
        error: data.failed > 0,
      });
    } catch (error) {
      setSendMessage({ text: errorText(error), error: true });
    }
    setBusy(false);
    refresh();
  };

  const clearAnnouncement = async (id: number) => {
    setConfirmingClear(false);
    setBusy(true);
    setClearMessage(null);
    const { error } = await client.rpc('clear_announcements', { p_through: id });
    if (!error) await refresh();
    setBusy(false);
    setClearMessage(
      error
        ? { text: error.message, error: true }
        : { text: 'Cleared. The section stays hidden until you send another notification.' },
    );
  };

  return (
    <Screen>
      <Card>
        <Heading>1. Live event and links</Heading>
        <Body>
          Leave a link empty to hide it from the contact page. iPhones show App Store tips instead of
          the sandwich link.
        </Body>
        <Field
          label="Live event title"
          value={draft.eventTitle}
          maxLength={120}
          onChangeText={(eventTitle) => setDraft({ ...draft, eventTitle })}
        />
        <Field
          label="Live event link"
          value={draft.eventUrl}
          placeholder="https://"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          onChangeText={(eventUrl) => setDraft({ ...draft, eventUrl })}
        />
        {CONTACT_LINKS.map(({ key, label }) => (
          <Field
            key={key}
            label={label}
            value={draft.links[key]}
            placeholder="https://"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            onChangeText={(url) => setDraft({ ...draft, links: { ...draft.links, [key]: url } })}
          />
        ))}
        <StatusMessage message={saveMessage} />
        <Button label="Save contact page" disabled={busy || !dirty} onPress={save} />
      </Card>

      <Card>
        <Heading>2. Send a notification</Heading>
        <Body>Goes to everyone with alerts on. Tapping it opens the contact page.</Body>
        <Field label="Title" value={title} maxLength={100} editable={!confirming} onChangeText={setTitle} />
        <Field
          label="Message"
          value={body}
          maxLength={500}
          multiline
          editable={!confirming}
          onChangeText={setBody}
        />
        {dirty && <Body tone="danger">Save your contact page changes before sending.</Body>}
        <StatusMessage message={sendMessage} />
        {confirming ? (
          <>
            <Body tone="text">Send this to everyone now? You can’t undo it.</Body>
            <Button label="Yes, send now" disabled={busy || dirty} onPress={send} />
            <Button secondary label="Cancel" onPress={() => setConfirming(false)} />
          </>
        ) : (
          <Button
            label={busy ? 'Working…' : 'Review and send'}
            disabled={busy || dirty || !title.trim() || !body.trim()}
            onPress={() => setConfirming(true)}
          />
        )}
      </Card>

      <Card>
        <Heading>3. Latest announcement</Heading>
        {announcement ? (
          <>
            <Body tone="text">{announcement.title}</Body>
            <Body>{announcement.body}</Body>
          </>
        ) : (
          !clearMessage && <Body>Nothing is showing on the contact page.</Body>
        )}
        <StatusMessage message={clearMessage} />
        {announcement &&
          (confirmingClear ? (
            <>
              <Body tone="text">Hide this from the contact page for everyone?</Body>
              <Button
                label="Yes, clear it"
                disabled={busy}
                onPress={() => clearAnnouncement(announcement.id)}
              />
              <Button secondary label="Keep it" onPress={() => setConfirmingClear(false)} />
            </>
          ) : (
            <Button
              label="Clear latest announcement"
              disabled={busy}
              onPress={() => setConfirmingClear(true)}
            />
          ))}
      </Card>

      <Button secondary label="Sign out" onPress={onSignOut} />
    </Screen>
  );
}
