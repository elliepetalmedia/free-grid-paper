import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { KofiButton } from "@/components/layout/KofiButton";
import { SitePromises } from "@/components/layout/SitePromises";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import FAQ from "@/pages/faq";
import NotFound from "@/pages/not-found";
import TemplatesPage from "@/pages/templates";
import CategoryPage from "@/pages/category";
import PresetPage from "@/pages/preset";
import GuidePage from "@/pages/guide";
import SitePage from "@/pages/site-page";
import { templates } from "@/content";

function Router() {
  const templateRoutes = templates.map((template) => (
    <Route key={template.path} path={template.path} component={Home} />
  ));

  return (
    <Switch>
      {/* Root is the generator itself, not a redirect to the library.
          /templates remains the browsable library, linked from the
          generator nav and footer. */}
      <Route path="/" component={Home} />
      {templateRoutes}
      <Route path="/templates" component={TemplatesPage} />
      <Route path="/category/:slug" component={CategoryPage} />
      <Route path="/preset/:slug" component={PresetPage} />
      <Route path="/guides/:slug" component={GuidePage} />
      <Route path="/faq" component={FAQ} />
      <Route path="/about">{() => <SitePage path="/about" />}</Route>
      <Route path="/contact">{() => <SitePage path="/contact" />}</Route>
      <Route path="/privacy">{() => <SitePage path="/privacy" />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-sidebar-border bg-sidebar px-4 py-1.5">
          <SitePromises />
          <KofiButton />
        </div>
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
