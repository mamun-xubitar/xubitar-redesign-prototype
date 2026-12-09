/* ---------------------------------------------------------------- data */
const GC={shopify:"g",ai:"b",more:"n"};
const SERVICES=C.services.map(s=>({...s,c:GC[s.group],href:`#/services/${s.slug}`}));
const S=slug=>SERVICES.find(s=>s.slug===slug);
const GROUP=k=>C.menu.find(g=>g.key===k);

/* project tiles: every one opens its case study. Products live on Our Products. */
const WORK=[
  {id:"bundles",t:"Bundles & quantity-break app",d:"Mix-and-match bundles, discounted at checkout by a Shopify Function.",tags:[["Shopify App","g"]],mock:mkBundles},
  {id:"ai-studio",t:"AI product image & copy studio",d:"Studio images and SEO copy for a whole catalogue, approved by the team.",tags:[["AI","b"],["Shopify","g"]],mock:mkStudio},
  {id:"order-hub",t:"Multi-store order hub",d:"One order queue for a supplier selling through several Shopify stores.",tags:[["Custom Software","n"],["Integrations","n"]],mock:mkOrderHub},
  {id:"importer",t:"Supplier catalogue importer",d:"Supplier catalogues in any format, uploaded to several stores at once.",tags:[["Integrations","n"],["Shopify","g"]],mock:mkImporter},
  {id:"design-centre",t:"Custom apparel design centre",d:"A design wizard and artwork editor that turns sketches into complete quote requests.",tags:[["Custom Software","n"]],mock:mkDesign},
];
const W=id=>WORK.find(w=>w.id===id);
