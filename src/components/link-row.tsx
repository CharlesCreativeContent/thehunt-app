import Ionicons from '@expo/vector-icons/Ionicons';
import { Children, type ComponentProps, type PropsWithChildren } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { tapFeedback } from '@/lib/haptics';
import { linkDetails } from '@/lib/link-details';
import { openLink, shareLink } from '@/lib/open-link';
import { useTheme } from '@/lib/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** A link with the photo or logo of where it goes. */
export function LinkRow({ label, url }: { label: string; url: string }) {
  const theme = useTheme();
  const { title, subtitle, image, brand, monogram, person } = linkDetails(label, url);

  return (
    <Row label={label} title={title} subtitle={subtitle} url={url}>
      {image ? (
        <Image
          source={image}
          accessibilityIgnoresInvertColors
          style={[styles.tile, styles.image, person && styles.round, { borderColor: theme.border }]}
        />
      ) : brand || !monogram ? (
        <IconTile icon={brand?.icon ?? 'link'} color={brand?.color} />
      ) : (
        <View style={[styles.tile, person && styles.round, { backgroundColor: theme.accentSoft }]}>
          <Text maxFontSizeMultiplier={1} style={[styles.initial, { color: theme.accent }]}>
            {monogram}
          </Text>
        </View>
      )}
    </Row>
  );
}

/** A link shown with an icon, in the brand's color when given. */
export function IconLinkRow({
  icon,
  color,
  label,
  subtitle,
  url,
}: {
  icon: IconName;
  color?: string;
  label: string;
  subtitle?: string;
  url: string;
}) {
  return (
    <Row label={label} title={label} subtitle={subtitle} url={url}>
      <IconTile icon={icon} color={color} />
    </Row>
  );
}

function Row({
  label,
  title,
  subtitle,
  url,
  children,
}: PropsWithChildren<{ label: string; title: string; subtitle?: string; url: string }>) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      accessibilityActions={[{ name: 'share', label: 'Share link' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === 'share') shareLink(title, url);
      }}
      onPress={() => openLink(url)}
      onLongPress={() => {
        tapFeedback();
        shareLink(title, url);
      }}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: theme.pressed }]}>
      {children}
      <View style={styles.text}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>}
      </View>
      <Ionicons name="arrow-forward" size={16} color={theme.muted} style={styles.arrow} />
    </Pressable>
  );
}

export function IconTile({ icon, color }: { icon: IconName; color?: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.tile, { backgroundColor: color ?? theme.accentSoft }]}>
      <Ionicons name={icon} size={22} color={color ? '#FFFFFF' : theme.accent} />
    </View>
  );
}

/** Rows separated by thin lines that start under the text. */
export function RowGroup({ children }: PropsWithChildren) {
  const theme = useTheme();
  return (
    <View>
      {Children.toArray(children).map((child, index) => (
        <View key={index}>
          {index > 0 && <View style={[styles.separator, { backgroundColor: theme.border }]} />}
          {child}
        </View>
      ))}
    </View>
  );
}

const TILE = 44;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    // The pressed highlight reaches past the text without moving it.
    marginHorizontal: -8,
    paddingHorizontal: 8,
    borderRadius: 14,
  },
  tile: {
    width: TILE,
    height: TILE,
    borderRadius: 12,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { borderWidth: StyleSheet.hairlineWidth, backgroundColor: '#FFFFFF' },
  round: { borderRadius: TILE / 2 },
  initial: { fontSize: 18, fontWeight: '700' },
  text: { flex: 1, gap: 2 },
  title: { fontSize: 16, lineHeight: 21, fontWeight: '600' },
  subtitle: { fontSize: 14, lineHeight: 19 },
  arrow: { transform: [{ rotate: '-45deg' }] },
  separator: { height: StyleSheet.hairlineWidth, marginLeft: TILE + 12 },
});
