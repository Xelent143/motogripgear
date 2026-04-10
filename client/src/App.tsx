import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ScrollToTop from "./components/ScrollToTop";

// ─── Critical pages (eagerly loaded for fast FCP) ───
import Home from "./pages/Home";
import Shop from "./pages/Shop";

// ─── Route-based code splitting (lazy loaded for performance) ───
const About = lazy(() => import("./pages/About"));
// const Services = lazy(() => import("./pages/Services")); // DISABLED: Not needed for MotoGrip
// const Products = lazy(() => import("./pages/Products")); // DISABLED: Using Shop instead
// const Portfolio = lazy(() => import("./pages/Portfolio")); // DISABLED: Not needed for MotoGrip
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const RFQ = lazy(() => import("./pages/RFQ"));
const Contact = lazy(() => import("./pages/Contact"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const GeoLanding = lazy(() => import("./pages/GeoLanding"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Shipping = lazy(() => import("./pages/Shipping"));

// Blog posts (lazy loaded — only fetched when user navigates to post)
const BlogCMTGuide = lazy(() => import("./pages/blog/BlogCMTGuide"));
const BlogSublimationGuide = lazy(() => import("./pages/blog/BlogSublimationGuide"));
const BlogCADvsManual = lazy(() => import("./pages/blog/BlogCADvsManual"));
const BlogQCChecklist = lazy(() => import("./pages/blog/BlogQCChecklist"));
const BlogOutsourcingBenefits = lazy(() => import("./pages/blog/BlogOutsourcingBenefits"));
const BlogSublimationRedFlags = lazy(() => import("./pages/blog/BlogSublimationRedFlags"));
const BlogPuffEmbroidery = lazy(() => import("./pages/blog/BlogPuffEmbroidery"));
const BlogCADGrading = lazy(() => import("./pages/blog/BlogCADGrading"));
const BlogCMTCosting = lazy(() => import("./pages/blog/BlogCMTCosting"));
const BlogPatchMistakes = lazy(() => import("./pages/blog/BlogPatchMistakes"));
const BlogReliableManufacturer = lazy(() => import("./pages/blog/BlogReliableManufacturer"));
const BlogHeavyweightHoodie = lazy(() => import("./pages/blog/BlogHeavyweightHoodie"));
const BlogBJJGiManufacturing = lazy(() => import("./pages/blog/BlogBJJGiManufacturing"));
const BlogSolarPoweredFactory = lazy(() => import("./pages/blog/BlogSolarPoweredFactory"));
const BlogOemVsOdm = lazy(() => import("./pages/blog/BlogOemVsOdm"));

// Admin & tools (lazy loaded — rarely visited by public users)
const Checkout = lazy(() => import("./pages/Checkout"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const CheckoutCancel = lazy(() => import("./pages/CheckoutCancel"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminOrderDetail = lazy(() => import("./pages/admin/AdminOrderDetail"));
const AdminInquiries = lazy(() => import("./pages/admin/AdminInquiries"));
const AdminInquiryDetail = lazy(() => import("./pages/admin/AdminInquiryDetail"));
const AdminCustomers = lazy(() => import("./pages/admin/AdminCustomers"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
// const AdminAIStudio = lazy(() => import("./pages/admin/AdminAIStudio")); // DISABLED: Not needed for MotoGrip
// const AdminProductAutomation = lazy(() => import("./pages/admin/AdminProductAutomation")); // DISABLED: Not needed for MotoGrip
const AdminContent = lazy(() => import("./pages/admin/AdminContent"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));
const AdminCategories = lazy(() => import("./pages/admin/AdminCategories"));
const AdminNewProduct = lazy(() => import("./pages/AdminNewProduct"));
const Customize = lazy(() => import("./pages/Customize"));
// const BrandingStudio = lazy(() => import("./pages/BrandingStudio")); // DISABLED: Not a core MotoGrip feature
// const TechPackCreator = lazy(() => import("./pages/TechPackCreator")); // DISABLED: Not a core MotoGrip feature
// const Design2D = lazy(() => import("./pages/Design2D")); // DISABLED: Not a core MotoGrip feature

// Lazy loading fallback
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm font-condensed tracking-widest uppercase">Loading...</p>
      </div>
    </div>
  );
}

// Pages that should NOT show the main Navbar/Footer (admin, checkout confirmation)
// Pages that should NOT show the main Navbar/Footer (admin, checkout confirmation)
const BARE_ROUTES = ["/admin-saad", "/customize", "/branding-studio"];

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      {/* <Route path="/services" component={Services} /> DISABLED: Not needed for MotoGrip */}
      {/* <Route path="/products" component={Products} /> DISABLED: Using Shop instead */}
      {/* <Route path="/portfolio" component={Portfolio} /> DISABLED: Not needed for MotoGrip */}
      <Route path="/blog" component={Blog} />
      <Route path="/blog/cmt-outsourcing-guide-sialkot" component={BlogCMTGuide} />
      <Route path="/blog/sublimation-printing-guide-sportswear" component={BlogSublimationGuide} />
      <Route path="/blog/cad-vs-manual-pattern-drafting-guide" component={BlogCADvsManual} />
      <Route path="/blog/apparel-manufacturing-qc-checklist" component={BlogQCChecklist} />
      <Route path="/blog/why-sportswear-brands-outsource-cmt-sialkot" component={BlogOutsourcingBenefits} />
      <Route path="/blog/5-signs-change-sublimation-vendor" component={BlogSublimationRedFlags} />
      <Route path="/blog/3d-puff-embroidery-streetwear-impact" component={BlogPuffEmbroidery} />
      <Route path="/blog/cad-grading-international-sizing-importance" component={BlogCADGrading} />
      <Route path="/blog/calculate-cmt-costs-export-shipment" component={BlogCMTCosting} />
      <Route path="/blog/3-mistakes-ordering-custom-patches-badges" component={BlogPatchMistakes} />
      <Route path="/blog/how-to-find-reliable-clothing-manufacturer-pakistan-2026" component={BlogReliableManufacturer} />
      <Route path="/blog/custom-450gsm-heavyweight-hoodie-manufacturer" component={BlogHeavyweightHoodie} />
      <Route path="/blog/bjj-gi-pearl-weave-manufacturing-sialkot" component={BlogBJJGiManufacturing} />
      <Route path="/blog/solar-powered-garment-factory-sialkot-pakistan" component={BlogSolarPoweredFactory} />
      <Route path="/blog/oem-vs-odm-clothing-manufacturing-model-comparison" component={BlogOemVsOdm} />


      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/rfq" component={RFQ} />
      <Route path="/contact" component={Contact} />
      {/* E-Commerce */}
      <Route path="/shop" component={Shop} />
      <Route path="/shop/:slug" component={ProductDetail} />
      <Route path="/locations/:slug" component={GeoLanding} />
      <Route path="/manufacturing/:region" component={GeoLanding} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/checkout/success" component={CheckoutSuccess} />
      <Route path="/checkout/cancel" component={CheckoutCancel} />
      {/* 3D Customizer & Tools */}
      <Route path="/customize" component={Customize} />
      {/* <Route path="/branding-studio" component={BrandingStudio} /> DISABLED: Not a core MotoGrip feature */}
      {/* <Route path="/tech-pack" component={TechPackCreator} /> DISABLED: Not a core MotoGrip feature */}
      {/* <Route path="/design" component={Design2D} /> DISABLED: Not a core MotoGrip feature */}

      {/* Legal & Info Pages */}
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/shipping" component={Shipping} />
      {/* Admin */}
      <Route path="/admin-saad" component={AdminDashboard} />
      <Route path="/admin-saad/login" component={AdminLogin} />
      <Route path="/admin-saad/orders" component={AdminOrders} />
      <Route path="/admin-saad/orders/:id" component={AdminOrderDetail} />
      <Route path="/admin-saad/inquiries" component={AdminInquiries} />
      <Route path="/admin-saad/inquiries/:id" component={AdminInquiryDetail} />
      <Route path="/admin-saad/customers" component={AdminCustomers} />
      <Route path="/admin-saad/products" component={AdminProducts} />
      <Route path="/admin-saad/ai-studio" component={AdminAIStudio} />
      <Route path="/admin-saad/product-automation" component={AdminProductAutomation} />
      <Route path="/admin-saad/content" component={AdminContent} />
      <Route path="/admin-saad/settings" component={AdminSettings} />
      <Route path="/admin-saad/categories" component={AdminCategories} />

      <Route path="/admin-saad/product/new" component={AdminNewProduct} />
      <Route path="/admin-saad/product/edit/:id" component={AdminNewProduct} />

      {/* SEO Redirects - Fix 404s from Google Search Console */}
      <Route path="/categories">
        {() => { window.location.href = "/shop"; return null; }}
      </Route>
      <Route path="/process">
        {() => { window.location.href = "/services"; return null; }}
      </Route>
      <Route path="/services/:subservice">
        {() => { window.location.href = "/services"; return null; }}
      </Route>

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

import FloatingWhatsApp from "./components/FloatingWhatsApp";

function Layout() {
  const [location] = useLocation();
  const isBare = BARE_ROUTES.some(r => location.startsWith(r));

  if (isBare) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Router />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Layout />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
