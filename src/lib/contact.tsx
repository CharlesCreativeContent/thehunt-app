import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { AppState } from 'react-native';

import { DEFAULT_CONTACT, type ContactPage } from '@/content/links';
import { supabase } from '@/lib/supabase';

export type Announcement = { id: number; title: string; body: string; created_at: string };

type ContactState = { page: ContactPage; announcement: Announcement | null };

const CACHE_KEY = 'contact-v2';
const INITIAL: ContactState = { page: DEFAULT_CONTACT, announcement: null };

const ContactContext = createContext<ContactState & { refresh: () => Promise<boolean> }>({
  ...INITIAL,
  refresh: async () => false,
});

export const useContact = () => useContext(ContactContext);

async function fetchContact(): Promise<ContactState | null> {
  if (!supabase) return null;
  const [page, announcement] = await Promise.all([
    supabase.from('contact_page').select('event_title, event_url, links').maybeSingle(),
    supabase
      .from('notifications')
      .select('id, title, body, created_at')
      .order('id', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  if (page.error) throw page.error;
  if (announcement.error) throw announcement.error;
  return {
    page: page.data
      ? {
          eventTitle: page.data.event_title,
          eventUrl: page.data.event_url,
          links: { ...DEFAULT_CONTACT.links, ...page.data.links },
        }
      : DEFAULT_CONTACT,
    announcement: announcement.data,
  };
}

export function ContactProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState(INITIAL);
  const latestRequest = useRef(0);

  /** Resolves to false when the latest content could not be loaded. */
  const refresh = useCallback(async () => {
    const request = ++latestRequest.current;
    try {
      const next = await fetchContact();
      if (!next) return false;
      if (request === latestRequest.current) {
        setState(next);
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(next));
      }
      return true;
    } catch (error) {
      console.warn('Could not refresh the contact page', error);
      return false;
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        // Skip the cache if a refresh already started, so it can't replace newer content.
        if (cached && latestRequest.current === 0) setState(JSON.parse(cached));
      } catch (error) {
        console.warn('Could not read the saved contact page', error);
      }
      if (latestRequest.current === 0) await refresh();
    })();
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  return <ContactContext value={{ ...state, refresh }}>{children}</ContactContext>;
}
