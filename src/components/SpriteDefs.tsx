import spriteMarkup from '../assets/sprite.svg?raw';

export function SpriteDefs() {
  return (
    <div
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: spriteMarkup }}
    />
  );
}
