'use client';

const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6">
      <img src="/pantheon_logo_purple.png" alt="Pantheon Logo" className="scale-90 h-12" />
      <img src="/images/menu.svg" alt="Menu" className="w-10" />
    </nav>
  )
}

export default NavBar;
