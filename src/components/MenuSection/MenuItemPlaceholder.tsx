import './MenuItemPlaceholder.scss';

interface MenuItemPlaceholderProps {
  index: number;
}

/** Refined skeleton tile — the real menu cards replace this in the next stage. */
export function MenuItemPlaceholder({ index }: MenuItemPlaceholderProps) {
  return (
    <div className="menu-placeholder" style={{ animationDelay: `${index * 90}ms` }}>
      <div className="menu-placeholder__image">
        <span aria-hidden="true">✦</span>
      </div>
      <div className="menu-placeholder__line menu-placeholder__line--title" />
      <div className="menu-placeholder__line menu-placeholder__line--meta" />
    </div>
  );
}
