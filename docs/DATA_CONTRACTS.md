## 7. Data contracts (the single most important section)

These schemas go in `docs/DATA_CONTRACTS.md`. Every agent reads/writes
exactly these shapes. If an agent wants to add a field, the contract is
updated first.

### research-brief.json

```json
{
  "client_slug": "smith-plumbing",
  "business_name": "Smith Plumbing",
  "owner_first_name": "John",
  "trade": "plumber",
  "town": "Naas",
  "county": "Kildare",
  "local_area": ["Kildare", "South Dublin", "Wicklow"],
  "phone": "0851234567",
  "phone_display": "085 123 4567",
  "email": "john@smithplumbing.ie",
  "years_experience": 15,
  "certifications": ["RGI Registered", "Fully Insured"],
  "services": [
    {
      "title": "Emergency Callouts",
      "description": "24/7 response to leaks, burst pipes, no heat.",
      "icon_hint": "Droplets"
    }
  ],
  "usps": [
    "Same-day callouts within 30km of Naas",
    "Fixed-price quotes — no surprise bills"
  ],
  "facebook_url": "https://facebook.com/...",
  "has_logo": true,
  "logo_path": "inputs/logo.png",
  "research_sources": ["facebook.com/smithplumbing", "google-business-listing"],
  "research_confidence": "high"
}
```

### brand-tokens.json

```json
{
  "source": "logo",
  "logo_description": "Green wrench inside a blue circle on white background",
  "primary_hex": "#1a6fa8",
  "primary_hsl": "207 74% 38%",
  "primary_light_hsl": "207 74% 92%",
  "header_bg_hsl": "0 0% 100%",
  "hero_overlay_start_hsl": "207 74% 38%",
  "hero_overlay_end_hsl": "150 10% 15%",
  "contrast_white_on_primary": 5.2,
  "contrast_passes_aa": true,
  "adjustments_made": "None",
  "logo_bg_removed_path": "inputs/logo-nobg.png",
  "secondary_hex": null
}
```

Note: HSL values are space-separated, no `hsl()` wrapper. This matches
what `src/index.css` expects in the template.

### copy-brief.json

```json
{
  "meta": {
    "page_title": "Smith Plumbing | Plumber in Naas, Co. Kildare",
    "description": "RGI-registered plumber in Naas. Same-day callouts, fixed-price quotes. Call John on 085 123 4567."
  },
  "hero": {
    "headline_line_1": "Plumbing in Naas",
    "headline_line_2": "Done Right, First Time",
    "subheadline": "RGI-registered. Fully insured. Same-day callouts across Kildare."
  },
  "why_choose_us": {
    "paragraph": "...",
    "reasons": ["8 specific, trade-relevant points"]
  },
  "services": [
    {"title": "...", "description": "max 2 sentences, specific, no filler"}
  ],
  "about": {"paragraphs": ["paragraph 1", "paragraph 2"]},
  "testimonials": [
    {"quote": "...", "author": "Mary", "location": "Co. Kildare", "job_type": "boiler replacement"}
  ],
  "faq": [{"question": "...", "answer": "..."}],
  "cta_section": {"headline": "...", "body": "..."}
}
```

### projects.json

```json
{
  "has_real_projects": false,
  "section_label": "Example work — real photos to follow",
  "projects": [
    {
      "id": "example-kitchen",
      "title": "Example kitchen refit",
      "category": "Kitchens",
      "cover_image": "/assets/projects/example-kitchen/cover.jpg",
      "images": ["/assets/projects/example-kitchen/1.jpg"],
      "is_placeholder": true
    }
  ],
  "categories": ["Kitchens", "Bathrooms", "Boilers"]
}
```

When `has_real_projects: true`, section_label is `"Recent work"`, titles
are specific ("Bathroom refit — Naas"), and `is_placeholder: false` on
every project.
