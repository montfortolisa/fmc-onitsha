# FMC Onitsha website – handover notes for the ICT Unit

A fast, static website: plain HTML pages, one stylesheet, two small scripts, and compressed WebP images.
It runs on any web host with no database or server software. Upload the contents of this folder as they are.

## 1. Before going live
1. **Fill in the contact settings** in `assets/site-config.js`: address, phone numbers, emails, SERVICOM hotlines,
   FOI officer, Anti-Corruption Unit, Data Protection Officer, ethics committee secretariat and social media links.
   Anything left empty stays hidden; once filled, it appears on every page where it belongs.
   The general `email` also activates the appointment, feedback and Anti-Corruption forms.
2. **Set the real web address.** The pages use `https://www.fmconitsha.gov.ng/` as a placeholder.
   Find and replace it in every `.html` file, `sitemap.xml` and `robots.txt` with the actual domain.
3. **Check the map** on `contact.html` points to the hospital's exact location.
4. Approvals still needed: the SERVICOM Charter (SERVICOM Department) and the privacy policy (legal review).

## 2. Hosting
- Any cPanel/Apache host: upload everything (including the hidden `.htaccess` file, which turns on compression and browser caching).
- Free alternatives that are fast in Nigeria: Netlify or Cloudflare Pages (drag and drop the folder).
- Federal institutions normally use a `.gov.ng` domain, registered through the approved government channels.

## 3. Being found on Google
- Each page has its own title, description and address, so Google can list them separately
  (for example "FMC Onitsha clinic days" leads to `departments.html#clinic-days`).
- After launch, add the site to **Google Search Console** and submit `sitemap.xml`.
- Create or claim the hospital's **Google Business Profile** with the same address and phone number.

## 4. Site search
`search.html` searches every section, department, doctor and news story. Its index is in
`assets/search-index.js` and is regenerated whenever the site is rebuilt.

## 5. Updating content
- Vacancies: `careers.html` (Current vacancies table).
- Procurement notices: `transparency.html` (Procurement table).
- Doctors and clinic days: `departments.html`.
- News: `news.html`.
After editing, update `assets/search-index.js` if the change should be searchable.
For frequent updates by non-technical staff, this design can be moved into a content management system such as WordPress.

## 6. Content still to come
Director of Administration's message; Board of Management; reports from Optometry, ART Unit, Radiology,
Scientific Office and Procurement; resident doctors' names; visiting hours; payment channels; SERVICOM service standards;
Pharmacy Bulletin and SERVICOM Charter PDFs; Mr. Anukam's photograph.
