/* ---------------------------------------------------------------- data */
const GC={shopify:"g",ai:"b",more:"n"};
const SERVICES=C.services.map(s=>({...s,c:GC[s.group],href:`#/services/${s.slug}`}));
const S=slug=>SERVICES.find(s=>s.slug===slug);
const GROUP=k=>C.menu.find(g=>g.key===k);

/* portfolio items. Items with a case study link to it; the rest have a portfolio page (brief §8.2) */
const WORK=[
  {id:"xpreorder",t:"XPreOrder",d:"Our public Shopify app for preorders, deposits and partial payments.",tags:[["Shopify App","g"],["Our product","n"]],cat:["shopify"],mock:mkXPreOrder,live:"Live on the Shopify App Store",
   client:"Our own product",industry:"Shopify app",country:"Worldwide",year:"2024",link:["View on the Shopify App Store","https://apps.shopify.com/xpreorder"],
   did:["An embedded admin app for preorder campaigns","Deposits and partial payments with Shopify selling plans","A theme app block for countdowns and ship dates","Email updates in the customer’s language"],tools:["React Router","Polaris","Admin GraphQL API","Selling plans","Theme app extensions"],shots:[[mkXPreOrder,"Preorder campaigns in Shopify admin"],[mkBundles,"The preorder block on a product page"]]},
  {id:"bundles",t:"Bundles & quantity-break app",d:"Mix-and-match bundles, discounted at checkout by a Shopify Function.",tags:[["Shopify App","g"]],cat:["shopify"],mock:mkBundles},
  {id:"ai-studio",t:"AI product image & copy studio",d:"Studio images and SEO copy for a whole catalogue, approved by the team.",tags:[["AI","b"],["Shopify","g"]],cat:["ai","shopify"],mock:mkStudio},
  {id:"order-hub",t:"Multi-store order hub",d:"One order queue for a supplier selling through several Shopify stores.",tags:[["Custom Software","n"],["Integrations","n"]],cat:["custom","integrations"],mock:mkOrderHub},
  {id:"importer",t:"Supplier catalogue importer",d:"Supplier catalogues in any format, uploaded to several stores at once.",tags:[["Integrations","n"],["Shopify","g"]],cat:["integrations","shopify"],mock:mkImporter},
  {id:"xocialai",t:"XocialAI",d:"Our AI social media manager: writes, designs and schedules posts.",tags:[["AI","b"],["Our product","n"]],cat:["ai"],mock:mkXocial,live:"Live product",
   client:"Our own product",industry:"Marketing software",country:"Worldwide",year:"2025",link:["Visit xocialai.com","https://xocialai.com/"],
   did:["AI post writing in each brand’s voice","Image generation for every post","One calendar for LinkedIn, Instagram, Facebook and X","An optional approval step before publishing"],tools:["Next.js","OpenAI","PostgreSQL","Background workers","Social APIs"],shots:[[mkXocial,"The weekly content calendar"],[mkStudio,"AI drafts waiting for approval"]]},
  {id:"design-centre",t:"Custom apparel design centre",d:"A design wizard and artwork editor that turns sketches into complete quote requests.",tags:[["Custom Software","n"]],cat:["custom"],mock:mkDesign,
   client:"Custom apparel company",industry:"Apparel decoration",country:"Australia",year:"2025",link:null,
   did:["A five-step design wizard: product, colour, artwork, sizes, review","An artwork editor with placement on front, back and sleeve","Size breakdowns and quantities in one form","Complete quote requests sent to the sales team"],tools:["Next.js","Fabric.js","PostgreSQL","S3 storage"],shots:[[mkDesign,"Step 3: artwork and placement"],[mkThemeEditor,"Quote request summary"]]},
  {id:"demo-agent",t:"AI store agent (demo)",d:"Support bot and shopping agent on a Shopify development store.",tags:[["AI","b"],["Shopify","g"]],cat:["ai","shopify"],mock:mkAgent,soon:"In progress",
   client:"Internal demo",industry:"Shopify store",country:"—",year:"2026",link:null,
   did:["A support bot that answers from store data and policies","A shopping agent that finds, compares and adds to cart","Human handoff with the full conversation","Shown live on every AI demo call"],tools:["Shopify Storefront API","OpenAI","Theme app extension","Vector search"],shots:[[mkAgent,"Shopping agent adding to cart"],[mkRag,"Answers with sources"]]},
];
const W=id=>WORK.find(w=>w.id===id);
