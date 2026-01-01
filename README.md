# Bare Skin & Aesthetics - Modern Website

A modern, responsive website for Bare Skin & Aesthetics built with Next.js 15, TypeScript, and Tailwind CSS.

## 🌟 Features

### Modern Design
- **2025-2026 Design Trends**: Clean, minimalist aesthetic with luxury feel
- **Mobile-First**: Fully responsive design optimized for all devices
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **Smooth Animations**: Subtle, professional transitions and effects

### SEO Optimized
- **Local SEO**: Optimized for Gold Coast and Northern Rivers search
- **Meta Tags**: Comprehensive metadata for all pages
- **Semantic HTML**: Proper structure for search engines
- **Performance**: Fast loading times for better rankings

### Key Pages
- ✅ **Homepage**: Modern hero, featured treatments, philosophy section
- ✅ **Treatments**: Comprehensive treatment listings with pricing
- ✅ **Our Approach**: Holistic skincare philosophy
- ✅ **Membership**: Three-tier membership program
- ✅ **Contact**: Contact information and inquiry form
- ✅ **Book Now**: Booking options page

### Services Included
**Advanced Facials:**
- Liquid Needling Skin Rejuvenation ($349)
- Skin Needling ($299)
- Plasma Glow Facial ($349)
- Buccal Sculpt & Contour Facial ($249)

**Consultations:**
- Acne Skin Consultation + Clear Skin Facial ($229)
- Skin Consultation + Barrier Repair Facial ($199)
- Skin Consultation & Product Trial ($99)
- Online Skin Consultation (From $179)

**Membership Tiers:**
- Glow Starter ($99/month)
- Radiance VIP ($249/month) - Most Popular
- Elite Transformation ($499/month)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment Options

### Option 1: Vercel (Recommended - FREE)

Vercel is the easiest and fastest way to deploy Next.js applications.

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow Prompts**
   - Link to your Git repository
   - Configure project settings
   - Deploy!

**Benefits:**
- Automatic HTTPS
- Global CDN
- Automatic deployments from Git
- Free for personal/commercial use
- Excellent performance

**Custom Domain:**
- Go to Vercel Dashboard → Your Project → Settings → Domains
- Add your domain (e.g., bareskinandaesthetics.com)
- Update DNS records as instructed
- Done!

### Option 2: Netlify

1. **Build the site**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `.next` folder to Netlify
   - Or connect your Git repository
   - Configure build command: `npm run build`
   - Publish directory: `.next`

### Option 3: Traditional Hosting (cPanel, etc.)

For traditional hosting, you'll need a Node.js environment:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Upload files** to your server

3. **Install dependencies** on server
   ```bash
   npm install --production
   ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Use PM2** to keep it running
   ```bash
   npm install -g pm2
   pm2 start npm --name "bareskin" -- start
   pm2 save
   pm2 startup
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific settings:

```env
# Site URL
NEXT_PUBLIC_SITE_URL=https://bareskinandaesthetics.com

# Contact Email (for forms)
NEXT_PUBLIC_CONTACT_EMAIL=info@bareskinandaesthetics.com

# Phone Number
NEXT_PUBLIC_PHONE=0755989999

# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Booking System Integration (when ready)
NEXT_PUBLIC_BOOKING_URL=https://your-booking-system.com
```

### Customization

#### Colors
Edit `tailwind.config.ts` to change brand colors:

```typescript
colors: {
  brand: {
    cream: "#F5E6E0",
    pink: "#E8C4B8",
    rose: "#D4A59A",
    // ... customize colors
  }
}
```

#### Fonts
Currently using:
- **Sans**: Inter
- **Serif**: Playfair Display

Change in `app/layout.tsx` if needed.

## 📱 Connecting Your Domain

### From Squarespace to New Site

1. **Don't cancel Squarespace yet** - Keep it running during transition

2. **Deploy new site** (use Vercel for easiest setup)

3. **Test on staging URL** (Vercel provides one automatically)

4. **When ready to switch:**
   - In Squarespace: Settings → Domains → DNS Settings
   - Update A record to point to new hosting
   - Or update nameservers if using Vercel/Netlify

5. **Wait for DNS propagation** (24-48 hours max)

6. **Verify everything works**

7. **Cancel Squarespace** (export any remaining data first)

## 📈 Next Steps & Improvements

### Immediate Priorities

1. **Add Real Images**
   - Replace placeholder backgrounds with professional photos
   - Add treatment before/after images
   - Include team photos

2. **Integrate Booking System**
   - Options: Acuity Scheduling, Calendly, Booksy, or custom
   - Update booking page with actual integration

3. **Add E-commerce**
   - For product sales
   - Consider: Shopify integration, Stripe, or custom

4. **Set Up Contact Form Backend**
   - Options: Formspree, SendGrid, or custom API
   - Currently form is frontend-only

5. **Add Google Analytics**
   - Track visitor behavior
   - Optimize based on data

### Content Additions

- [ ] Blog section for SEO
- [ ] Testimonials/reviews page
- [ ] Before/after gallery
- [ ] Team/about page
- [ ] FAQ page
- [ ] Privacy policy & terms

### SEO Enhancements

- [ ] Add structured data (Schema.org)
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google My Business
- [ ] Create location-specific landing pages
- [ ] Add blog for content marketing
- [ ] Get backlinks from local directories

### Technical Improvements

- [ ] Add image optimization
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Add analytics
- [ ] Implement actual booking system
- [ ] Add live chat widget (optional)
- [ ] Email newsletter integration

## 🎨 Design System

### Color Palette

- **Brand Cream**: `#F5E6E0` - Light, warm backgrounds
- **Brand Pink**: `#E8C4B8` - Soft accents
- **Brand Rose**: `#D4A59A` - Primary CTA color
- **Brand Nude**: `#C7937F` - Hover states
- **Brand Taupe**: `#A8786B` - Secondary elements
- **Brand Brown**: `#6B4E44` - Text, dark elements
- **Accent Gold**: `#D4AF37` - Special highlights
- **Accent Sage**: `#9CAF88` - Holistic health references

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Components

All components are in `/components`:
- `Header.tsx` - Navigation with mobile menu
- `Footer.tsx` - Site footer with links

## 📁 Project Structure

```
/app
  /treatments
    page.tsx          # All treatments overview
  /approach
    page.tsx          # Holistic approach philosophy
  /membership
    page.tsx          # Membership tiers
  /contact
    page.tsx          # Contact information
  /book
    page.tsx          # Booking options
  layout.tsx          # Root layout with header/footer
  page.tsx            # Homepage
  globals.css         # Global styles

/components
  Header.tsx          # Site header
  Footer.tsx          # Site footer

/public
  /images             # Static images (add yours here)
```

## 🔒 Security

- HTTPS automatically handled by Vercel/Netlify
- No sensitive data in client code
- Environment variables for configuration
- Regular dependency updates recommended

## 📞 Support

For questions about this website:
- Review this README
- Check Next.js documentation: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs

## 🏆 Comparison: Old vs New

### Old Squarespace Site
- ❌ Dated design (2018-2020 era)
- ❌ Limited customization
- ❌ $200-400/year ongoing costs
- ❌ Slower performance
- ❌ Generic templates
- ❌ Limited SEO control

### New Next.js Site
- ✅ Modern 2025-2026 design
- ✅ Complete customization freedom
- ✅ FREE hosting (Vercel)
- ✅ Lightning-fast performance
- ✅ Unique, branded design
- ✅ Full SEO optimization
- ✅ Scalable for growth
- ✅ Professional code quality

## 📊 Performance Goals

Target metrics (use Lighthouse):
- Performance: 95+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

## License

Proprietary - Bare Skin & Aesthetics

---

Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS
