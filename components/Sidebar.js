import SidebarContent from './SidebarContent';

// Floating liquid-glass panel on desktop.
export default function Sidebar({ lang }) {
  return (
    <aside className="glass fixed bottom-4 left-4 top-4 z-30 hidden w-[272px] overflow-hidden rounded-[30px] md:block">
      <div className="no-scrollbar h-full overflow-y-auto px-3.5 py-7">
        <SidebarContent lang={lang} />
      </div>
    </aside>
  );
}
