# Fireworks Manufacturer Website

## Phase 1 --- Discovery & Requirements

**Document type:** Phase plan and execution log\
**Project status:** Planning\
**Phase status:** Not started\
**Version:** 1.0\
**Last updated:** 2026-12-06

------------------------------------------------------------------------

## 1. Purpose of this document

This document is the working record for Phase 1 of the Fireworks
Manufacturer Website project.

It serves three purposes:

1.  Define the objective, scope, steps, and completion criteria for this
    phase.
2.  Record decisions, evidence, assumptions, open questions, and
    outcomes as work progresses.
3.  Provide a consistent place to record the result of every individual
    step.

This file should be updated throughout the phase. Do not silently
replace earlier decisions. When a decision changes, record the change in
the Decision Log with its date and reason.

### Documentation rule

Every step in this phase must produce a separate result document:

`PHASE_01_STEP_XX_<STEP_NAME>_RESULT.md`

The result document should record what was actually completed, not
merely what was planned. If a step is blocked or only partially
complete, state that clearly.

At the end of Phase 1, this phase file and all step result files should
be committed to the project's documentation repository.

------------------------------------------------------------------------

## 2. Project overview

Build a premium, responsive product-catalogue website for a fireworks
manufacturer.

The website is intended primarily for individual customers. Visitors
should be able to discover the manufacturer's products, browse
categories, inspect product information and safety guidance, and contact
the manufacturer about individual products.

The manufacturer or its authorised employees should be able to maintain
the catalogue through a simple, secure admin dashboard without editing
source code or using GitHub.

**The product is an informational catalogue and enquiry website, not an
e-commerce platform.**

### 2.1 Confirmed business context

-   The website is for one fireworks manufacturer, not a multi-vendor
    marketplace.
-   The primary audience is individual customers.
-   The manufacturer already has a company identity and brand assets.
-   The developer will initially configure and manage the system.
-   After deployment, a worker at the manufacturer may manage products.
-   The admin experience must be understandable to a non-technical
    employee.

### 2.2 Initial product categories

The catalogue is expected to include categories such as:

-   Sparklers
-   Ground Chakkars
-   Flower Pots
-   Sky Shots
-   Sound Crackers
-   Other categories to be confirmed with the manufacturer

Categories must be manageable through the admin dashboard. The list
above is illustrative and is not a hard-coded final list.

------------------------------------------------------------------------

## 3. Product vision and goals

### 3.1 Customer goals

A visitor should be able to:

-   Understand who the manufacturer is.
-   Browse the product catalogue by category.
-   Search for products.
-   View product names, photographs, descriptions, brand, packaging
    quantity and other approved details.
-   Read common safety guidance.
-   See additional warnings on individual products when the manufacturer
    considers them necessary.
-   Contact the manufacturer about a particular product through
    WhatsApp.

### 3.2 Manufacturer goals

The manufacturer should be able to:

-   Maintain product information without developer involvement.
-   Add, edit, publish, unpublish and remove products.
-   Create and manage product categories.
-   Upload and replace product photographs.
-   Manage optional product-specific warnings.
-   Update relevant business and website information.
-   Use the dashboard with minimal training.

### 3.3 Project quality goals

-   Premium light visual design.
-   Responsive layouts, with mobile experience treated as a first-class
    requirement.
-   Clear product photography and readable product information.
-   Accessible controls and understandable error messages.
-   Secure admin operations.
-   Reliable persistence of product data and images.
-   Search-engine-friendly public pages.
-   Low operating cost, while respecting provider limits and terms.

------------------------------------------------------------------------

## 4. Confirmed design direction

**Selected direction: Premium Light.**

The visual identity should feel premium, polished, modern and
trustworthy. It should not resemble a generic e-commerce template.

Initial design principles:

-   Light backgrounds and generous whitespace.
-   Strong typography and clear information hierarchy.
-   Restrained accent colours informed by the manufacturer's actual
    brand identity.
-   High-quality product photography.
-   Consistent product-card proportions.
-   Subtle, purposeful motion rather than excessive animation.
-   Clear and prominent enquiry actions.
-   A separate, usability-first visual approach for the admin dashboard.

The final palette, typography, components and visual references must be
established after reviewing the manufacturer's logo and brand assets.

### UI/UX tooling

The developer intends to use the UI UX Pro Max skill with Antigravity to
support design and implementation.

Reference: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

This tool is an implementation aid, not a replacement for the approved
requirements and design decisions in the project documentation.

------------------------------------------------------------------------

## 5. Initial website scope

### 5.1 Public website --- proposed scope

-   Home page
-   Product catalogue
-   Category listing pages
-   Product detail pages
-   About the Manufacturer
-   Common Safety Guidelines
-   Contact page
-   Product-specific WhatsApp enquiry actions
-   Search and basic category filtering

### 5.2 Admin dashboard --- proposed scope

-   Secure admin access
-   Dashboard overview
-   Add and edit products
-   Publish and unpublish products
-   Delete products with confirmation
-   Add, edit, activate and reorder categories
-   Upload, preview, replace and remove product images
-   Maintain optional product-specific warnings
-   Manage common safety content
-   Manage approved homepage content and featured products
-   Manage relevant contact and company information

The exact first-release scope will be confirmed during this phase.

### 5.3 Explicitly excluded from the initial scope

-   Shopping cart
-   Checkout
-   Online payment
-   Online order placement
-   Order management
-   Customer purchase accounts
-   Multi-vendor or marketplace functionality

Do not add these features without a formal scope change and a fresh
legal review.

------------------------------------------------------------------------

## 6. Legal and compliance constraint

The project must be designed as an informational product catalogue and
enquiry website, not an online ordering or sales platform.

The prior project discussion identified Supreme Court directions
concerning online sale of fireworks and a PESO circular dated 11 April
2023. The exact legal interpretation of displaying prices and
product-specific WhatsApp enquiry functionality must be confirmed before
launch with an appropriately qualified legal adviser and, where
appropriate, the relevant authority.

**Important:** This document does not constitute legal advice or
establish that any particular feature is legally permitted.

Until legal review is complete:

-   Treat public price display as **pending approval**.
-   Treat WhatsApp enquiry wording and behaviour as **pending
    approval**.
-   Do not implement cart, checkout, order submission or payment
    features.
-   Do not describe an enquiry button as a purchase or order button.
-   Do not assume that a disclaimer makes an otherwise prohibited
    workflow lawful.
-   Obtain and retain the manufacturer's applicable licences and
    approvals as part of launch readiness.

The website must display only manufacturer-approved product
descriptions, specifications and safety guidance.

------------------------------------------------------------------------

## 7. Proposed technical direction --- not yet frozen

The current preferred architecture is:

  -----------------------------------------------------------------------
  Layer                   Proposed technology     Intended responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                React + Vite            Public website and
                                                  admin interface

  Hosting                 Cloudflare Pages        Frontend hosting

  Backend                 Cloudflare Pages        API and server-side
                          Functions / Workers     business logic

  Database                Cloudflare D1           Products, categories
                                                  and site content

  Image storage           Cloudflare R2           Product photographs

  Source control          GitHub                  Source code and
                                                  documentation

  Admin access            To be evaluated         Secure staff
                                                  authentication
  -----------------------------------------------------------------------

This is a proposed direction, not a final technical decision. Phase 2
must validate the architecture against current provider pricing, quotas,
authentication requirements, image-upload requirements, backups and
deployment constraints.

Live product content and images should not require a frontend
redeployment when an employee edits the catalogue.

GitHub is intended for source code and version control, not as the live
product database or production image store.

------------------------------------------------------------------------

## 8. Phase 1 --- Discovery & Requirements

### 8.1 Objective

Collect the information required to define an accurate, testable and
approved product specification before architecture and implementation
begin.

### 8.2 Phase 1 steps

  --------------------------------------------------------------------------
  Step              Name              Expected output      Status
  ----------------- ----------------- -------------------- -----------------
  01                Manufacturer and  Manufacturer/brand   Not started
                    brand discovery   discovery result     

  02                Catalogue and     Product and category Not started
                    product data      data result          
                    discovery                              

  03                Customer journey  Customer experience  Not started
                    and public        requirements result  
                    website                                
                    requirements                           

  04                Admin users and   Admin requirements   Not started
                    workflows         result               

  05                Legal, safety and Compliance and       Not started
                    content           content result       
                    constraints                            

  06                Non-functional    Quality and          Not started
                    requirements      operational          
                                      requirements result  

  07                Scope review and  Approved Phase 1     Not started
                    requirements      requirements         
                    sign-off                               
  --------------------------------------------------------------------------

### 8.3 Step details and acceptance criteria

#### Step 01 --- Manufacturer and brand discovery

**Objective:** Understand the manufacturer and collect the assets and
facts needed to represent the business accurately.

Collect:

-   Official company/manufacturer name.
-   Brand name, if different.
-   Logo files and permitted variants.
-   Brand colours and typography guidance, if available.
-   Company history and approved About Us content.
-   Factory/manufacturer address and approved contact details.
-   Official phone and WhatsApp contact number(s).
-   Existing website, brochures, catalogues and social links.
-   Approved photographs of the factory, facilities, team or products.
-   Relevant licences, certifications and claims that the manufacturer
    is authorised to publish.

**Acceptance criteria:**

-   The official business and brand names are confirmed.
-   Required brand assets are received or recorded as outstanding.
-   Contact information is verified by the manufacturer.
-   Unsupported marketing claims are not added.

**Result file:**
`PHASE_01_STEP_01_MANUFACTURER_AND_BRAND_DISCOVERY_RESULT.md`

#### Step 02 --- Catalogue and product data discovery

**Objective:** Establish the actual catalogue structure and the
information available for each product.

Collect:

-   Official category list.
-   Product list under each category.
-   Product names and brand information.
-   Short and full descriptions.
-   Product photographs and usage permissions.
-   Packaging quantity and unit.
-   Price information and whether prices vary by location, season or
    customer type.
-   Manufacturer-approved product specifications.
-   Common safety guidance.
-   Optional product-specific warnings.
-   Products that should be hidden, discontinued or marked unavailable.

Confirm whether the catalogue needs:

-   One main image or multiple images per product.
-   Product variants.
-   Different pack sizes.
-   Different prices for different pack sizes.
-   Product sorting and featured-product flags.
-   Product availability/status indicators.

**Acceptance criteria:**

-   Category and product fields are documented.
-   At least a representative sample of real product records is
    available.
-   Missing or inconsistent product data is recorded.
-   No product specification or safety claim is invented.

**Result file:**
`PHASE_01_STEP_02_CATALOGUE_AND_PRODUCT_DATA_DISCOVERY_RESULT.md`

#### Step 03 --- Customer journey and public website requirements

**Objective:** Define what visitors can do and what information they
see.

Confirm:

-   Home page content and priorities.
-   Category browsing behaviour.
-   Product card information.
-   Product detail page information.
-   Search behaviour.
-   Category filtering and sorting.
-   WhatsApp enquiry behaviour.
-   Contact page content.
-   About Us content.
-   Common safety page content.
-   Mobile navigation behaviour.
-   Language requirements.
-   Accessibility expectations.

**Acceptance criteria:**

-   Main customer journeys are documented.
-   Each public page has a defined purpose.
-   Enquiry behaviour is described without implying online order
    acceptance.
-   Mobile requirements are included.

**Result file:**
`PHASE_01_STEP_03_CUSTOMER_JOURNEY_AND_PUBLIC_WEBSITE_REQUIREMENTS_RESULT.md`

#### Step 04 --- Admin users and workflows

**Objective:** Design catalogue management around the needs of a
non-technical employee.

Identify:

-   Initial administrator.
-   Expected number of staff users.
-   Who can add or edit products.
-   Who approves content before publishing.
-   Whether multiple people may edit the catalogue.
-   Required login method.
-   Password/account recovery expectations.
-   Whether staff roles are required in the first release.

Document workflows for:

-   Login and logout.
-   Adding a product.
-   Editing a product.
-   Uploading and replacing images.
-   Creating and reordering categories.
-   Adding optional product warnings.
-   Publishing and unpublishing products.
-   Deleting products.
-   Editing homepage content.
-   Editing common safety and contact content.

**Acceptance criteria:**

-   Every required admin task has a clear workflow.
-   Permissions are defined.
-   Destructive actions have confirmation/recovery expectations.
-   A non-technical employee can understand the proposed workflow.

**Result file:** `PHASE_01_STEP_04_ADMIN_USERS_AND_WORKFLOWS_RESULT.md`

#### Step 05 --- Legal, safety and content constraints

**Objective:** Record the restrictions and approvals that affect what
the website may publish and how visitors may interact with it.

Confirm with the manufacturer and qualified adviser:

-   Whether public product prices may be displayed.
-   Whether product-specific WhatsApp enquiries are acceptable.
-   Approved wording for enquiry actions.
-   Features that must not be implemented.
-   Applicable manufacturer and product licensing requirements.
-   Approved product descriptions and specifications.
-   Approved common safety guidance.
-   Who is responsible for reviewing safety content.
-   Whether any products require additional warnings.

**Acceptance criteria:**

-   Open legal questions are clearly recorded.
-   Features requiring legal approval are marked as blocked pending
    approval.
-   Safety content has an identified approving party.
-   No legal or safety assumption is presented as a confirmed fact.

**Result file:**
`PHASE_01_STEP_05_LEGAL_SAFETY_AND_CONTENT_CONSTRAINTS_RESULT.md`

#### Step 06 --- Non-functional requirements

**Objective:** Define the quality, security, operational and performance
expectations.

Cover:

-   Responsive design and supported screen sizes.
-   Performance and image optimisation.
-   Accessibility.
-   SEO and share previews.
-   Authentication and authorisation.
-   Upload validation and size limits.
-   Data validation and error handling.
-   Backups and restoration.
-   Logging and monitoring.
-   Availability expectations.
-   Browser support.
-   Privacy and data retention.
-   Expected catalogue size and traffic.
-   Budget and acceptable recurring cost.

**Acceptance criteria:**

-   Requirements are specific enough to test.
-   Security and backup expectations are documented.
-   Expected usage is estimated or marked unknown.
-   Budget assumptions are recorded and not treated as guaranteed
    provider pricing.

**Result file:**
`PHASE_01_STEP_06_NON_FUNCTIONAL_REQUIREMENTS_RESULT.md`

#### Step 07 --- Scope review and requirements sign-off

**Objective:** Consolidate the results and approve the requirements
baseline.

Activities:

-   Review all Step 01--06 result files.
-   Resolve contradictions.
-   Identify missing information.
-   Separate confirmed requirements from assumptions.
-   Create a prioritised feature list.
-   Identify launch blockers.
-   Confirm what belongs in the first release.
-   Record deferred features.
-   Obtain project-owner approval.

**Acceptance criteria:**

-   All phase steps are completed or explicitly marked as
    blocked/deferred.
-   Requirements have unique identifiers where useful.
-   Open questions have owners or next actions.
-   First-release scope is approved.
-   No unresolved contradiction is hidden.
-   Phase 1 is formally marked complete.

**Result file:**
`PHASE_01_STEP_07_SCOPE_REVIEW_AND_REQUIREMENTS_SIGN_OFF_RESULT.md`

------------------------------------------------------------------------

## 9. Requirement classification

Use these labels consistently in the phase documents:

-   **CONFIRMED:** Explicitly agreed by the project owner or verified
    with the manufacturer.
-   **PROPOSED:** Recommended but not yet approved.
-   **PENDING:** Requires information, approval or verification.
-   **ASSUMPTION:** Temporary working assumption; must not be treated as
    fact.
-   **OUT OF SCOPE:** Explicitly excluded from the current release.
-   **BLOCKED:** Cannot proceed until a dependency is resolved.

Each important requirement should have an identifier, for example:

-   `PUB-001` --- Public website requirement.
-   `ADM-001` --- Admin requirement.
-   `CAT-001` --- Catalogue requirement.
-   `SEC-001` --- Security requirement.
-   `LEG-001` --- Legal/compliance requirement.
-   `NFR-001` --- Non-functional requirement.

------------------------------------------------------------------------

## 10. Step result document standard

Create one result file for every step using this structure.

``` markdown
# Phase 1 — Step XX: <Step Name>

**Status:** Completed / Partially Completed / Blocked  
**Date:** YYYY-MM-DD  
**Prepared by:**  
**Reviewed by:**  
**Related phase document:** PHASE_01_DISCOVERY_AND_REQUIREMENTS.md

## 1. Objective

What this step was intended to establish.

## 2. Work completed

List the actual work performed.

## 3. Findings

Record verified findings. Distinguish manufacturer-provided information,
external research and developer recommendations.

## 4. Decisions

| ID | Decision | Status | Rationale |
|---|---|---|---|

## 5. Requirements identified

| Requirement ID | Requirement | Priority | Status |
|---|---|---|---|

## 6. Outstanding questions

| Question | Why it matters | Owner | Next action |
|---|---|---|---|

## 7. Risks and dependencies

Record risks, blockers and dependencies.

## 8. Deliverables

List files, diagrams, datasets or other outputs created.

## 9. Acceptance criteria review

For each acceptance criterion, record Pass / Fail / Pending and evidence.

## 10. Conclusion

Summarise the actual outcome and whether the next step can begin.
```

Do not mark a step complete just because a document has been generated.
Completion requires the acceptance criteria to be met or explicitly
waived by the project owner.

------------------------------------------------------------------------

## 11. AI-assisted working protocol

The project will use different AI tools for different tasks.

### ChatGPT and Claude --- planning and documentation

Either tool may be used to:

-   Draft and refine Markdown documentation.
-   Analyse requirements.
-   Review architecture proposals.
-   Identify missing requirements and edge cases.
-   Review consistency between documents.
-   Prepare step result reports.
-   Explain technical trade-offs.

Use whichever tool is appropriate for the task and available
context/token budget. Do not assume that either model has read project
files unless those files have actually been supplied in that
conversation.

### Antigravity --- implementation

Antigravity will be used for coding and project implementation.

Before asking it to implement a feature:

1.  Supply the relevant approved documentation.
2.  Identify the exact phase and step.
3.  Define the intended change and acceptance criteria.
4.  Ask it to inspect the existing code before modifying it.
5.  Require it to report files changed, tests run and outstanding
    issues.
6.  Review the changes before accepting them.

Antigravity must not silently change approved requirements or
architecture. Any proposed deviation should be documented and approved
first.

### Documentation handoff rule

When moving between ChatGPT and Claude:

-   Share the latest phase document.
-   Share the relevant step result files.
-   Share any supporting manufacturer material.
-   State which decisions are confirmed and which are still pending.
-   Ask the receiving model to preserve the existing project terminology
    and document structure.

Avoid maintaining conflicting copies of the same document. The project
repository should contain the authoritative version.

------------------------------------------------------------------------

## 12. Documentation and repository organisation

Proposed documentation layout:

``` text
fireworks-manufacturer-website/
│
├── docs/
│   ├── project/
│   │   ├── PROJECT_OVERVIEW.md
│   │   └── DECISION_LOG.md
│   │
│   ├── phase-01-discovery/
│   │   ├── PHASE_01_DISCOVERY_AND_REQUIREMENTS.md
│   │   └── results/
│   │       ├── PHASE_01_STEP_01_MANUFACTURER_AND_BRAND_DISCOVERY_RESULT.md
│   │       ├── PHASE_01_STEP_02_CATALOGUE_AND_PRODUCT_DATA_DISCOVERY_RESULT.md
│   │       ├── PHASE_01_STEP_03_CUSTOMER_JOURNEY_AND_PUBLIC_WEBSITE_REQUIREMENTS_RESULT.md
│   │       ├── PHASE_01_STEP_04_ADMIN_USERS_AND_WORKFLOWS_RESULT.md
│   │       ├── PHASE_01_STEP_05_LEGAL_SAFETY_AND_CONTENT_CONSTRAINTS_RESULT.md
│   │       ├── PHASE_01_STEP_06_NON_FUNCTIONAL_REQUIREMENTS_RESULT.md
│   │       └── PHASE_01_STEP_07_SCOPE_REVIEW_AND_REQUIREMENTS_SIGN_OFF_RESULT.md
│   │
│   ├── phase-02-technical-specification/
│   ├── phase-03-ui-ux/
│   ├── phase-04-infrastructure/
│   ├── phase-05-backend/
│   ├── phase-06-public-frontend/
│   ├── phase-07-admin-dashboard/
│   ├── phase-08-testing/
│   └── phase-09-production-launch/
│
├── src/
├── public/
├── tests/
└── README.md
```

This is a proposed structure. It can be adjusted when the implementation
repository is created.

------------------------------------------------------------------------

## 13. Initial decision log

  -----------------------------------------------------------------------------
  ID                Decision          Status            Notes
  ----------------- ----------------- ----------------- -----------------------
  DEC-001           Website is for    CONFIRMED         Not a multi-vendor
                    one fireworks                       marketplace
                    manufacturer                        

  DEC-002           Primary audience  CONFIRMED         Initial target audience
                    is individual                       
                    customers                           

  DEC-003           Website is an     CONFIRMED         No online ordering
                    informational                       workflow
                    catalogue and                       
                    enquiry site                        

  DEC-004           Premium Light is  CONFIRMED         Final palette depends
                    the visual                          on brand assets
                    direction                           

  DEC-005           Each product has  PROPOSED /        Product name may be
                    a WhatsApp        PENDING LEGAL     included in the message
                    enquiry action    REVIEW            

  DEC-006           Common safety     CONFIRMED         Content must be
                    page plus                           manufacturer-approved
                    optional product                    
                    warnings                            

  DEC-007           Admin dashboard   CONFIRMED         Must be simple for
                    is required                         non-technical staff

  DEC-008           React + Vite and  PROPOSED          Validate in Phase 2
                    Cloudflare                          
                    services are                        
                    preferred                           

  DEC-009           Public price      PENDING           Requires legal
                    display                             clarification

  DEC-010           Domain has not    CONFIRMED         Select after
                    yet been                            brand/domain review
                    purchased                           

  DEC-011           UI UX Pro Max     CONFIRMED AS      Validate tool workflow
                    with Antigravity  INTENT            during design phase
                    will support                        
                    UI/UX work                          
  -----------------------------------------------------------------------------

------------------------------------------------------------------------

## 14. Open questions at the start of Phase 1

These questions must be answered during the relevant steps:

1.  What is the manufacturer's official name and brand name?
2.  What logo, brand colours and visual assets are available?
3.  What is the final category list?
4.  How many products are expected initially?
5.  Are product variants or multiple pack sizes required?
6.  Are product prices fixed, seasonal or variable?
7.  What image formats and approximate image sizes are available?
8.  Does every product need multiple photographs?
9.  What is the official WhatsApp number and who will respond to
    enquiries?
10. What staff members need admin access?
11. Should admin access use email verification, password login or
    another approach?
12. Is the website English-only initially, or should Tamil be included?
13. Who approves product specifications and safety content?
14. Who will provide legal approval for the public catalogue and enquiry
    workflow?
15. Should employees be able to edit homepage banners and featured
    products?
16. What traffic and catalogue growth should the system accommodate?

Do not invent answers. Record unknowns and assign an owner or next
action.

------------------------------------------------------------------------

## 15. Phase 1 completion checklist

-   [ ] Manufacturer identity and brand assets documented.
-   [ ] Product categories and product fields documented.
-   [ ] Representative product data collected.
-   [ ] Public website requirements documented.
-   [ ] Customer journey documented.
-   [ ] Admin users and workflows documented.
-   [ ] Legal and safety constraints documented.
-   [ ] Non-functional requirements documented.
-   [ ] Requirements classified and prioritised.
-   [ ] Contradictions and open questions reviewed.
-   [ ] First-release scope approved.
-   [ ] All seven step result documents reviewed.
-   [ ] Phase 1 sign-off recorded.

**Phase 1 is complete only when the project owner approves the
requirements baseline.**

------------------------------------------------------------------------

## 16. Change history

  -----------------------------------------------------------------------
  Version                 Date                    Changes
  ----------------------- ----------------------- -----------------------
  1.0                     2026-12-06              Initial Phase 1 plan
                                                  created from the
                                                  project planning
                                                  discussion

  -----------------------------------------------------------------------
