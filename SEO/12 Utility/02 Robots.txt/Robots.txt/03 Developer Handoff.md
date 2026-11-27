# Robots.txt: Implementation Brief

**URL:** `/robots.txt`
**Status:** Brief complete; implementation pending.

Define crawl rules from actual deployed routes and intended public/private access. Reference the production sitemap URL. Protect private data with authentication: robots.txt is not access control. Do not use Disallow as a substitute for noindex. Use deployment authentication or noindex for beta/staging and verify production does not inherit a site-wide noindex or blocking rule.

Validate the served response, content type, intended crawl behaviour and Search Console discovery after deployment. No sitemap or keyword plan was created or changed in this work.
