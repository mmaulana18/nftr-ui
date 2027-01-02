'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AppSidebarChildItem {
  id: string;
  label: string;
  href?: string;
  badge?: string | number;
}

export interface AppSidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  badge?: string | number;
  children?: AppSidebarChildItem[];
}

export interface AppSidebarSection {
  id: string;
  title?: string;
  items: AppSidebarItem[];
}

export interface AppSidebarProps {
  sections: AppSidebarSection[];
  activeId?: string;
  defaultActiveId?: string;
  onSelectItem?: (item: { id: string; label: string; href?: string }) => void;
  showSearch?: boolean;
  searchPlaceholder?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
  /** Optional custom link renderer (e.g. Next.js <Link>) */
  renderLink?: (props: {
    href: string;
    className: string;
    children: React.ReactNode;
    onClick?: () => void;
    title?: string;
  }) => React.ReactNode;
}

export function AppSidebar({
  sections,
  activeId: controlledActiveId,
  defaultActiveId,
  onSelectItem,
  showSearch = true,
  searchPlaceholder = 'Quick search...',
  searchQuery: controlledQuery,
  onSearchChange,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  header,
  footer,
  density = 'relaxed',
  className,
  renderLink
}: AppSidebarProps) {
  const [internalActive, setInternalActive] = React.useState(defaultActiveId ?? '');
  const [internalQuery, setInternalQuery] = React.useState('');
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const activeId = controlledActiveId ?? internalActive;
  const query = controlledQuery ?? internalQuery;
  const isCollapsed = controlledCollapsed ?? internalCollapsed;

  // Determine which collapsible groups should start open (any group containing activeId)
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const sec of sections) {
      for (const item of sec.items) {
        if (item.children?.some(c => c.id === activeId)) {
          initial[item.id] = true;
        }
      }
    }
    return initial;
  });

  // Auto-open parent group whenever activeId changes via route navigation
  React.useEffect(() => {
    for (const sec of sections) {
      for (const item of sec.items) {
        if (item.children?.some(c => c.id === activeId)) {
          setOpenGroups(prev => (prev[item.id] ? prev : { ...prev, [item.id]: true }));
        }
      }
    }
  }, [activeId, sections]);

  // Global Cmd+K / Ctrl+K shortcut to focus sidebar quick search when visible
  React.useEffect(() => {
    if (!showSearch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isCollapsed) {
          if (controlledCollapsed === undefined) setInternalCollapsed(false);
          onCollapsedChange?.(false);
        }
        setTimeout(() => searchInputRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSearch, isCollapsed, controlledCollapsed, onCollapsedChange]);

  const setQuery = (next: string) => {
    if (controlledQuery === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  const toggleCollapsed = () => {
    const next = !isCollapsed;
    if (controlledCollapsed === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  const toggleGroup = (id: string) => {
    if (isCollapsed) {
      if (controlledCollapsed === undefined) setInternalCollapsed(false);
      onCollapsedChange?.(false);
      setOpenGroups(prev => ({ ...prev, [id]: true }));
      return;
    }
    setOpenGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (item: { id: string; label: string; href?: string }) => {
    if (controlledActiveId === undefined) setInternalActive(item.id);
    onSelectItem?.(item);
  };

  const q = query.trim().toLowerCase();
  const rowHeight = density === 'tight' ? 'h-8' : density === 'normal' ? 'h-[34px]' : 'h-9';

  return (
    <aside
      data-nftr-component="app-sidebar"
      data-density={density}
      data-collapsed={isCollapsed ? 'true' : 'false'}
      className={cn(
        'flex flex-col justify-between border-r border-[var(--nftr-sidebar-border)] bg-[var(--nftr-sidebar-bg)] transition-[width] duration-200 select-none',
        isCollapsed ? 'w-[64px]' : 'w-[252px]',
        className
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
        {header && !isCollapsed && <div className="px-1">{header}</div>}

        {/* Top Quick Search */}
        {showSearch && !isCollapsed && (
          <label className="relative flex h-8.5 items-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-2.5 focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]">
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2 shrink-0 text-[var(--nftr-text-muted)]"
            >
              <circle cx="8.75" cy="8.75" r="5.75" />
              <path d="M13.2 13.2 L17.2 17.2" />
            </svg>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="min-w-0 flex-1 border-0 bg-transparent text-[12.5px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
            />
            {!query && (
              <kbd className="ml-1 shrink-0 rounded-[4px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-1 py-0.5 font-mono text-[10px] leading-none text-[var(--nftr-text-muted)]">
                ⌘K
              </kbd>
            )}
          </label>
        )}

        {/* Scrollable Navigation Sections */}
        <nav aria-label="Sidebar navigation" className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-0.5">
          {sections.map(section => {
            const visibleItems = section.items
              .map(item => {
                if (!q) return item;
                const parentMatches = item.label.toLowerCase().includes(q);
                if (item.children) {
                  const matchedChildren = item.children.filter(c =>
                    c.label.toLowerCase().includes(q)
                  );
                  if (parentMatches) return item;
                  if (matchedChildren.length > 0) return { ...item, children: matchedChildren };
                  return null;
                }
                return parentMatches ? item : null;
              })
              .filter((x): x is AppSidebarItem => Boolean(x));

            if (visibleItems.length === 0) return null;

            return (
              <div key={section.id} className="flex flex-col gap-0.5">
                {section.title && !isCollapsed && (
                  <div className="px-2.5 pt-1 pb-1.5 text-[11px] font-medium tracking-[0.04em] text-[var(--nftr-text-muted)]">
                    {section.title}
                  </div>
                )}

                {visibleItems.map(item => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const hasActiveChild = Boolean(item.children?.some(c => c.id === activeId));
                  const isOpen = hasChildren && (Boolean(q) || Boolean(openGroups[item.id]));
                  const isActive = item.id === activeId;

                  if (hasChildren) {
                    return (
                      <div key={item.id} className="flex flex-col">
                        <button
                          type="button"
                          title={isCollapsed ? item.label : undefined}
                          aria-expanded={isOpen}
                          onClick={() => toggleGroup(item.id)}
                          className={cn(
                            'group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 text-[13px] transition-colors',
                            rowHeight,
                            hasActiveChild && !isOpen
                              ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-sidebar-item-active-text)]'
                              : 'font-normal text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
                            isCollapsed && 'justify-center px-0'
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {item.icon && (
                              <span
                                className={cn(
                                  'shrink-0',
                                  hasActiveChild
                                    ? 'text-[var(--nftr-brand-primary)]'
                                    : 'text-[var(--nftr-text-muted)] group-hover:text-[var(--nftr-text-strong)]'
                                )}
                              >
                                {item.icon}
                              </span>
                            )}
                            {!isCollapsed && <span className="truncate">{item.label}</span>}
                          </span>

                          {!isCollapsed && (
                            <span className="flex shrink-0 items-center gap-1.5">
                              {item.badge !== undefined && (
                                <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">
                                  {item.badge}
                                </span>
                              )}
                              <svg
                                aria-hidden="true"
                                width="13"
                                height="13"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={cn(
                                  'text-[var(--nftr-text-muted)] transition-transform duration-150',
                                  isOpen && 'rotate-90'
                                )}
                              >
                                <path d="M7.5 5 L12.5 10 L7.5 15" />
                              </svg>
                            </span>
                          )}
                        </button>

                        {isOpen && !isCollapsed && item.children && (
                          <div className="mt-0.5 ml-4 flex flex-col gap-0.5 border-l border-[var(--nftr-border-subtle)] pl-2.5">
                            {item.children.map(child => {
                              const childActive = child.id === activeId;
                              const childCls = cn(
                                'flex h-8 w-full items-center justify-between gap-2 rounded-[7px] px-2.5 text-[12.5px] transition-colors no-underline',
                                childActive
                                  ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-sidebar-item-active-text)]'
                                  : 'text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]'
                              );
                              const inner = (
                                <>
                                  <span className="truncate">{child.label}</span>
                                  {child.badge !== undefined && (
                                    <span className="rounded-full bg-[var(--nftr-surface-control)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--nftr-text-muted)]">
                                      {child.badge}
                                    </span>
                                  )}
                                </>
                              );
                              if (child.href && renderLink) {
                                return (
                                  <React.Fragment key={child.id}>
                                    {renderLink({
                                      href: child.href,
                                      className: childCls,
                                      children: inner,
                                      onClick: () => handleSelect(child)
                                    })}
                                  </React.Fragment>
                                );
                              }
                              return (
                                <button
                                  key={child.id}
                                  type="button"
                                  onClick={() => handleSelect(child)}
                                  className={cn(childCls, 'cursor-pointer text-left')}
                                >
                                  {inner}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  const itemCls = cn(
                    'group flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 text-[13px] transition-colors no-underline',
                    rowHeight,
                    isActive
                      ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-sidebar-item-active-text)]'
                      : 'font-normal text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
                    isCollapsed && 'justify-center px-0'
                  );

                  const content = (
                    <>
                      <span className="flex min-w-0 items-center gap-2.5">
                        {item.icon && (
                          <span
                            className={cn(
                              'shrink-0',
                              isActive
                                ? 'text-[var(--nftr-brand-primary)]'
                                : 'text-[var(--nftr-text-muted)] group-hover:text-[var(--nftr-text-strong)]'
                            )}
                          >
                            {item.icon}
                          </span>
                        )}
                        {!isCollapsed && <span className="truncate">{item.label}</span>}
                      </span>
                      {!isCollapsed && item.badge !== undefined && (
                        <span className="rounded-full border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--nftr-text-muted)]">
                          {item.badge}
                        </span>
                      )}
                    </>
                  );

                  if (item.href && renderLink) {
                    return (
                      <React.Fragment key={item.id}>
                        {renderLink({
                          href: item.href,
                          className: itemCls,
                          children: content,
                          title: isCollapsed ? item.label : undefined,
                          onClick: () => handleSelect(item)
                        })}
                      </React.Fragment>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={isCollapsed ? item.label : undefined}
                      onClick={() => handleSelect(item)}
                      className={cn(itemCls, 'cursor-pointer text-left')}
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer + Cloudflare-style Sidebar Collapse Toggle */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--nftr-sidebar-border)] px-3 py-2.5">
        {!isCollapsed && footer ? <div className="min-w-0 flex-1">{footer}</div> : <span />}
        <button
          type="button"
          onClick={toggleCollapsed}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-[var(--nftr-text-muted)] transition-colors hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]"
        >
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" />
            <path d="M7.5 3.5 V16.5" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
