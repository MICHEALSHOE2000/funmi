const Footer = () => {
  return (
    <footer className="bg-navy border-t border-gold/20 py-8">
      <div className="container mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg font-semibold text-cream">
          Funmilola
        </p>
        <p className="text-cream/50 font-body text-sm">
          © {new Date().getFullYear()} Light Way Homes and Investment Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
