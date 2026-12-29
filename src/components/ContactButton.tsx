import { setPortraitExcited } from '../lib/events';
import VenomButton from './VenomButton';

type Props = { label?: string; href: string; compact?: boolean };

export function ContactButton({ label = 'Contact Me', href, compact = false }: Props) {
  const stageWidth = compact ? 'clamp(170px, 42vw, 230px)' : 'clamp(260px, 60vw, 380px)';
  const stageHeight = compact ? 115 : 170;
  const buttonSize = compact ? 40 : 56;
  const reach = compact ? 55 : 85;

  return (
    <div
      onPointerEnter={() => setPortraitExcited(true)}
      onPointerLeave={() => setPortraitExcited(false)}
      onFocus={() => setPortraitExcited(true)}
      onBlur={() => setPortraitExcited(false)}
      style={{ width: stageWidth, height: stageHeight }}
    >
      <VenomButton
        label={label}
        size={buttonSize}
        reach={reach}
        cursor="native"
        autoplay={false}
        gooColor="#FFFFFF"
        textColor="#0C0C0C"
        background="transparent"
        advanced={{ sense: reach * 1.8, release: reach * 1.35 }}
        onClick={() => {
          window.location.href = href;
        }}
        style={{ minWidth: 0, minHeight: 0, width: '100%', height: '100%' }}
      />
    </div>
  );
}
