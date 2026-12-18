import { BOOKING_URL } from '@/lib/links';

const Footer = () => {
  const footerColumns = [
    {
      title: 'Passion4Growth',
      links: [
        { label: 'Services', href: '#services' },
        { label: 'Programs', href: '#programs' },
        { label: 'Case Studies', href: '#case-studies' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'FAQ', href: '#faq' },
        { label: 'Book a Strategy Call', href: BOOKING_URL }
      ]
    },
    {
      title: 'Connect',
      links: [
        { label: 'Email', href: 'mailto:hello@passion4growth.biz' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/company/passion4growth/' }
      ]
    }
  ];

  return (
    <footer className="bg-muted text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img src="/p4g_logo_long.png" alt="Passion4Growth" className="h-8 w-auto" />
              <span className="sr-only">Passion4Growth</span>
            </div>
            <p className="text-white/80 text-sm">
              Revenue Growth Partner for B2B founders and executive teams.
            </p>
          </div>

          {/* Links Columns */}
          {footerColumns.map((column, index) => (
            <div key={index}>
              <h3 className="font-semibold text-white mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors duration-200 text-sm"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              Copyright Passion4Growth. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="mailto:hello@passion4growth.biz" className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
