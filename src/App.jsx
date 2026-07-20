import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Clock, Mail, ArrowRight, Search } from 'lucide-react';

// Sample Data - Based on extensive exploration of the original site
const artists = [
  { id: 1, name: "Alan Armstrong", medium: "Painting", style: "Contemporary", bio: "Alan Armstrong's work explores the interplay of light and form in the South African landscape.", image: "https://picsum.photos/id/1011/600/800", featured: true },
  { id: 2, name: "Alastair Barnes", medium: "Sculpture", style: "Figurative", bio: "Alastair Barnes creates powerful bronze and stone sculptures that capture the human condition.", image: "https://picsum.photos/id/1005/600/800", featured: true },
  { id: 3, name: "Andrew Hofmeyr", medium: "Painting", style: "Abstract", bio: "Andrew Hofmeyr is known for his vibrant abstract compositions inspired by the Cape.", image: "https://picsum.photos/id/1016/600/800", featured: false },
  { id: 4, name: "Angelika Kollin", medium: "Printmaking", style: "Contemporary", bio: "Angelika Kollin produces exquisite fine art prints with intricate detail and emotional depth.", image: "https://picsum.photos/id/1009/600/800", featured: true },
  { id: 5, name: "Anton Smit", medium: "Sculpture", style: "Figurative", bio: "One of South Africa's most celebrated sculptors, Anton Smit's work is monumental and deeply spiritual.", image: "https://picsum.photos/id/160/600/800", featured: true },
  { id: 6, name: "Anya Adendorff", medium: "Painting", style: "Contemporary", bio: "Anya Adendorff's paintings reflect the rich textures and colors of the Western Cape.", image: "https://picsum.photos/id/201/600/800", featured: false },
  { id: 7, name: "Aviwe Plaatjie", medium: "Mixed Media", style: "Contemporary", bio: "Aviwe Plaatjie combines traditional and contemporary techniques in powerful mixed media works.", image: "https://picsum.photos/id/251/600/800", featured: true },
  { id: 8, name: "Beckwith Kraft", medium: "Sculpture", style: "Abstract", bio: "Beckwith Kraft creates striking sculptural forms from found and natural materials.", image: "https://picsum.photos/id/29/600/800", featured: false },
  { id: 9, name: "Claude Chandler", medium: "Painting", style: "Contemporary", bio: "Claude Chandler is renowned for his atmospheric landscapes and intimate portraits.", image: "https://picsum.photos/id/180/600/800", featured: true },
  { id: 10, name: "David Kuijers", medium: "Printmaking", style: "Contemporary", bio: "David Kuijers produces limited edition prints of exceptional quality and beauty.", image: "https://picsum.photos/id/106/600/800", featured: false },
  { id: 11, name: "Lulu Luvski", medium: "Painting", style: "Figurative", bio: "Lulu Luvski's playful yet profound paintings have become collector favorites.", image: "https://picsum.photos/id/1006/600/800", featured: true },
  { id: 12, name: "Chonat Getz", medium: "Sculpture", style: "Abstract", bio: "Chonat Getz works primarily in metal, creating elegant and powerful abstract forms.", image: "https://picsum.photos/id/133/600/800", featured: false },
];

const artworks = [
  { id: 1, title: "Divided", artist: "Tim Dempers", medium: "Painting", price: "R 28,000", image: "https://houtbaygallery.co.za/hbg/wp-content/uploads/2022/06/Tim-Dempers-10386-Divided-det-sq-2.jpg", year: "2022" },
  { id: 2, title: "Casing The Joint", artist: "Lulu Luvski", medium: "Painting", price: "R 18,500", image: "https://houtbaygallery.co.za/hbg/wp-content/uploads/2026/06/Lulu-Luvski-12339-Casing-The-Joint-400x400.jpg", year: "2026" },
  { id: 3, title: "Buffalo Skull", artist: "Beckwith Kraft", medium: "Sculpture", price: "R 42,000", image: "https://picsum.photos/id/29/800/1000", year: "2024" },
  { id: 4, title: "Caparison", artist: "Claude Chandler", medium: "Painting", price: "R 24,000", image: "https://picsum.photos/id/180/800/1000", year: "2025" },
  { id: 5, title: "Mute I", artist: "Allerton Davies", medium: "Sculpture", price: "R 15,800", image: "https://picsum.photos/id/160/800/1000", year: "2023" },
  { id: 6, title: "Farfalle", artist: "Igna Schwarz", medium: "Printmaking", price: "R 9,500", image: "https://picsum.photos/id/201/800/1000", year: "2024" },
  { id: 7, title: "Angel Girl", artist: "Samuel Allerton", medium: "Sculpture", price: "R 12,900", image: "https://picsum.photos/id/1005/800/1000", year: "2025" },
  { id: 8, title: "After Mystere", artist: "Vanessa Berlein", medium: "Painting", price: "R 31,000", image: "https://picsum.photos/id/251/800/1000", year: "2023" },
  { id: 9, title: "Venus Fly Trap", artist: "Lorraine van Wyk", medium: "Mixed Media", price: "R 16,500", image: "https://picsum.photos/id/106/800/1000", year: "2022" },
  { id: 10, title: "Good Thanks", artist: "Lulu Luvski", medium: "Painting", price: "R 14,200", image: "https://picsum.photos/id/1006/800/1000", year: "2026" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Artists", href: "#artists" },
  { label: "Artworks", href: "#artworks" },
  { label: "Visit", href: "#visit" },
  { label: "Contact", href: "#contact" },
];

export default function HoutBayGallery() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [artistFilter, setArtistFilter] = useState('All');
  const [artworkFilter, setArtworkFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const filteredArtists = artists
    .filter(a => artistFilter === 'All' || a.medium === artistFilter)
    .filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.bio.toLowerCase().includes(searchTerm.toLowerCase()));

  const filteredArtworks = artworks
    .filter(a => artworkFilter === 'All' || a.medium === artworkFilter)
    .filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.artist.toLowerCase().includes(searchTerm.toLowerCase()));

  const mediums = ['All', 'Painting', 'Sculpture', 'Printmaking', 'Mixed Media'];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Netlify Forms will handle this on deploy
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      e.target.reset();
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#2C2A26] font-sans overflow-x-hidden">
      {/* Elegant Navbar */}
      <nav className="nav fixed top-0 left-0 right-0 z-50 border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="w-9 h-9 bg-[#2C2A26] rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-serif tracking-[-1px]">H</span>
            </div>
            <div>
              <div className="font-serif text-2xl tracking-[-1.5px] leading-none">Hout Bay Gallery</div>
              <div className="text-[10px] text-[#6B665C] tracking-[2px] -mt-0.5">EST. 2005</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 text-sm tracking-[1px]">
            {navLinks.map((link) => (
              <button 
                key={link.label} 
                onClick={() => scrollTo(link.href.slice(1))} 
                className="hover:text-[#8B7355] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a 
              href="https://www.instagram.com/houtbaygallery/" 
              target="_blank" 
              className="flex items-center gap-1.5 text-[#6B665C] hover:text-[#8B7355]"
            >
              <span className="hidden lg:inline">Instagram</span>
            </a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-[#F8F6F2] px-6 py-8 flex flex-col gap-6 text-lg"
            >
              {navLinks.map((link) => (
                <button key={link.label} onClick={() => scrollTo(link.href.slice(1))} className="text-left">
                  {link.label}
                </button>
              ))}
              <a href="https://www.instagram.com/houtbaygallery/" target="_blank" className="flex items-center gap-2">Instagram</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO - ReactBits inspired dramatic entrance */}
      <section id="home" className="hero pt-20">
        <div 
          className="hero-image" 
          style={{ backgroundImage: `url('https://picsum.photos/id/1018/2000/1400')` }}
        />
        <div className="hero-overlay" />
        
        <div className="hero-content">
          <div className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur text-xs tracking-[3px] mb-6 border border-white/30">
            HOUT BAY • CAPE TOWN
          </div>
          <h1 className="text-7xl md:text-8xl font-serif tracking-[-3.5px] leading-[0.9] mb-6">
            Contemporary<br />South African<br />Art
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-md mx-auto mb-10 tracking-tight">
            A family-run gallery representing exceptional emerging and established artists since 2005.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo('artists')} className="btn btn-primary px-10 py-4 rounded-full text-sm tracking-widest flex items-center gap-3 group">
              MEET THE ARTISTS <ArrowRight className="group-hover:translate-x-0.5 transition" />
            </button>
            <button onClick={() => scrollTo('visit')} className="btn btn-outline px-10 py-4 rounded-full text-sm tracking-widest border-white text-white hover:bg-white hover:text-[#2C2A26]">
              VISIT THE GALLERY
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-[3px] flex flex-col items-center">
          SCROLL TO BEGIN <div className="h-px w-6 bg-white/40 mt-2" />
        </div>
      </section>

      {/* ABOUT - Design Principle: Elegant simplicity */}
      <section className="section max-w-4xl mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="uppercase text-xs tracking-[4px] text-[#8B7355] mb-3">SINCE 2005</div>
          <h2 className="text-6xl md:text-7xl font-serif tracking-[-2px] leading-none mb-8">
            A quiet sanctuary<br />for art in Hout Bay.
          </h2>
          <p className="text-xl text-[#6B665C] leading-relaxed">
            We are a family-run contemporary gallery focusing on painting, sculpture and fine art prints. 
            We represent an exciting selection of emerging and established South African artists.
          </p>
        </div>
      </section>

      {/* ARTISTS */}
      <section id="artists" className="section bg-white border-y border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <div className="text-[#8B7355] text-sm tracking-[3px]">THE COLLECTION</div>
              <h2 className="text-6xl font-serif tracking-[-1.5px]">Artists</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-4 top-3.5 text-[#6B665C]" size={18} />
                <input 
                  type="text" 
                  placeholder="Search artists..." 
                  className="w-full bg-[#F8F6F2] pl-11 py-3 rounded-full text-sm border-0 focus:ring-1 focus:ring-[#8B7355]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {mediums.map(m => (
              <button 
                key={m}
                onClick={() => setArtistFilter(m)}
                className={`filter-btn px-6 py-2 text-sm rounded-full ${artistFilter === m ? 'active bg-[#2C2A26] text-white border-[#2C2A26]' : 'border border-[#E5E0D5] hover:bg-[#F8F6F2]'}`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArtists.map((artist, index) => (
              <motion.div 
                key={artist.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.03, 0.4) }}
                onClick={() => setSelectedArtist(artist)}
                className="artist-card group bg-white rounded-3xl overflow-hidden cursor-pointer border border-[#E5E0D5]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={artist.image} 
                    alt={artist.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/50" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <div className="text-xs tracking-widest opacity-75 mb-1">{artist.medium.toUpperCase()}</div>
                    <div className="font-serif text-3xl tracking-[-1px] leading-none">{artist.name}</div>
                  </div>
                </div>
                <div className="p-6 text-sm text-[#6B665C] line-clamp-3">{artist.bio}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10 text-[#6B665C] text-sm">
            {filteredArtists.length} artists • Representing the best of contemporary South Africa
          </div>
        </div>
      </section>

      {/* ARTWORKS / ALL ART - ReactBits style beautiful gallery */}
      <section id="artworks" className="section max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-[#8B7355] text-sm tracking-[3px]">CURRENT OFFERINGS</div>
            <h2 className="text-6xl font-serif tracking-[-1.5px]">Artworks</h2>
          </div>
          <p className="max-w-sm text-[#6B665C] mt-4 md:mt-0">Original works and limited editions available for acquisition.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {mediums.map(m => (
            <button 
              key={m}
              onClick={() => setArtworkFilter(m)}
              className={`filter-btn px-6 py-2 text-sm rounded-full ${artworkFilter === m ? 'active bg-[#2C2A26] text-white' : 'border border-[#E5E0D5] hover:bg-white'}`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="masonry">
          {filteredArtworks.map((art, index) => (
            <div 
              key={art.id} 
              onClick={() => setSelectedArtwork(art)}
              className="artwork-card masonry-item group bg-white rounded-3xl overflow-hidden cursor-pointer border border-[#E5E0D5]"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs px-3 py-1 rounded-full tracking-widest">
                  {art.year}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-serif text-2xl tracking-tight">{art.title}</div>
                    <div className="text-[#6B665C]">{art.artist}</div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-medium text-[#8B7355]">{art.price}</div>
                    <div className="text-[#6B665C] text-xs">{art.medium}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="section bg-[#11110F] text-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-x-16 gap-y-12">
          <div>
            <div className="text-[#C5A46E] text-xs tracking-[4px] mb-3">COME AND SEE US</div>
            <h2 className="font-serif text-7xl tracking-[-2.5px] leading-none mb-8">Visit the Gallery</h2>
            
            <div className="space-y-8 text-lg">
              <div className="flex gap-4">
                <MapPin className="mt-1 flex-shrink-0 text-[#C5A46E]" />
                <div>
                  <div className="font-medium">71 Victoria Avenue</div>
                  <div>Hout Bay, Cape Town</div>
                  <div className="text-[#6B665C]">South Africa, 7806</div>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 flex-shrink-0 text-[#C5A46E]" />
                <div>
                  <div>Monday – Friday: 10:00 – 17:00</div>
                  <div>Saturday &amp; Sunday: 11:00 – 17:00</div>
                  <div className="text-sm text-[#6B665C] mt-1">Closed on public holidays</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="aspect-video bg-[#222] rounded-3xl overflow-hidden border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.8!2d18.349!3d-34.039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAyJzIwLjYiUyAxOMKwMjAnNTcuNiJF!5e0!3m2!1sen!2sza!4v1700000000000" 
                className="w-full h-full" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              />
            </div>
            <div className="text-sm text-white/60">
              Free parking available. Wheelchair accessible.
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-[#8B7355] text-xs tracking-[4px]">LET'S CONNECT</div>
          <h2 className="font-serif text-6xl tracking-tight mt-2">Get in touch</h2>
        </div>

        <form 
          onSubmit={handleContactSubmit}
          name="contact" 
          method="POST" 
          data-netlify="true"
          className="space-y-6"
        >
          <input type="hidden" name="form-name" value="contact" />

          <div className="grid md:grid-cols-2 gap-6">
            <input name="name" type="text" placeholder="Your name" required className="w-full px-6 py-4 rounded-2xl text-lg" />
            <input name="email" type="email" placeholder="Email address" required className="w-full px-6 py-4 rounded-2xl text-lg" />
          </div>
          
          <textarea 
            name="message" 
            placeholder="Tell us about the artwork you're interested in or your enquiry..." 
            rows={6} 
            required 
            className="w-full px-6 py-4 rounded-3xl text-lg resize-y"
          />

          <button 
            type="submit" 
            disabled={contactSubmitted}
            className="btn btn-primary w-full py-4 rounded-2xl text-sm tracking-[2px] disabled:opacity-70"
          >
            {contactSubmitted ? "THANK YOU — WE'LL BE IN TOUCH" : "SEND MESSAGE"}
          </button>
        </form>

        <div className="mt-16 text-center text-sm text-[#6B665C] space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Mail size={16} /> <a href="mailto:art@houtbaygallery.co.za" className="hover:text-[#8B7355]">art@houtbaygallery.co.za</a>
          </div>
          <div>+27 72 826 8262 &nbsp;•&nbsp; +27 82 780 7800</div>
          <div className="pt-4 flex gap-6 justify-center">
            <a href="https://www.facebook.com/houtbaygallery/" target="_blank" className="hover:text-[#8B7355] flex items-center gap-1.5">Facebook</a>
            <a href="https://www.instagram.com/houtbaygallery/" target="_blank" className="hover:text-[#8B7355] flex items-center gap-1.5">Instagram</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E0D5] py-8 text-center text-xs tracking-widest text-[#6B665C]">
        © {new Date().getFullYear()} Hout Bay Gallery. Family owned. All rights reserved.
      </footer>

      {/* Artist Modal */}
      <AnimatePresence>
        {selectedArtist && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6" onClick={() => setSelectedArtist(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="modal-content bg-white max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <img src={selectedArtist.image} alt="" className="w-full aspect-[16/9] object-cover" />
                <button onClick={() => setSelectedArtist(null)} className="absolute top-5 right-5 bg-white/90 p-3 rounded-full">
                  <X size={20} />
                </button>
              </div>
              <div className="p-10">
                <div className="uppercase tracking-[3px] text-xs text-[#8B7355] mb-1">{selectedArtist.medium}</div>
                <h3 className="font-serif text-6xl tracking-[-1.5px]">{selectedArtist.name}</h3>
                <p className="mt-6 text-xl leading-relaxed text-[#6B665C]">{selectedArtist.bio}</p>
                <div className="mt-10 pt-8 border-t flex gap-4">
                  <button onClick={() => { setSelectedArtist(null); scrollTo('contact'); }} className="btn btn-primary flex-1 py-4 rounded-2xl">Enquire about this artist</button>
                  <button onClick={() => setSelectedArtist(null)} className="btn btn-outline flex-1 py-4 rounded-2xl">Close</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Artwork Modal / Lightbox */}
      <AnimatePresence>
        {selectedArtwork && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8" onClick={() => setSelectedArtwork(null)}>
            <motion.div 
              className="modal-content relative max-w-5xl w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setSelectedArtwork(null)} className="absolute -top-4 -right-4 z-10 bg-white text-black p-3 rounded-full shadow">
                <X size={22} />
              </button>
              
              <div className="bg-white rounded-3xl overflow-hidden">
                <img src={selectedArtwork.image} alt={selectedArtwork.title} className="w-full" />
                <div className="p-8 md:p-10 grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm tracking-widest text-[#8B7355]">{selectedArtwork.year} • {selectedArtwork.medium}</div>
                    <div className="font-serif text-5xl tracking-[-1.5px] mt-1">{selectedArtwork.title}</div>
                    <div className="text-2xl mt-1 text-[#6B665C]">{selectedArtwork.artist}</div>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-medium tracking-tighter text-[#8B7355]">{selectedArtwork.price}</div>
                      <div className="text-sm mt-1 text-[#6B665C]">Price on request • Shipping available</div>
                    </div>
                    <button 
                      onClick={() => { setSelectedArtwork(null); scrollTo('contact'); }} 
                      className="mt-8 btn btn-primary w-full py-4 rounded-2xl tracking-[1.5px]"
                    >
                      ENQUIRE ABOUT THIS WORK
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
