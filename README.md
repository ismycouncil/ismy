# Institut Statistik Malaysia · GitHub Pages

Unzip and open index.html in a browser to review the site. No build, database, package installation or API keys are required. The website uses local assets. External journal and conference links require internet access.

## Publish a preview

1. Use an organisation-controlled GitHub account. Create a new repository such as ismy-website. A public repository makes its contents visible to everyone. Keep application records and private files out of it.
2. Use Add file → Upload files and drag the extracted contents into the repository. Preserve folders. Confirm index.html appears beside assets at the root. Commit to main. The optional hidden .nojekyll file is included for direct static publishing.
3. Open Settings → Pages → Build and deployment. Select Deploy from a branch, main and /(root). Save.
4. Follow the URL in Pages after deployment. Test on a phone and desktop before directing the existing domain to GitHub. The preview address normally follows https://OWNER.github.io/REPOSITORY/.

[GitHub publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Before changing the domain

- Confirm the Council mailbox, membership categories, fees and permission to republish photography, posters, journal cover and branding. The highlight photos illustrate the wider ISMy community and are not verified photographs of the specific featured events. Replace them with event-specific photographs if available.
- This is an editorial rebuild with selected historical content. Preserve a separate export of the old website, its posts and its form submissions. Eleven former paths have forwarding pages including /blog, /contact-us and /become-a-member. Compare other incoming URLs with the old sitemap and add redirects where needed.
- The membership selector creates a draft email requesting application instructions. The contact page uses email links. Neither stores submissions. For formal applications, link to an Institute-approved secure form from membership.html and replace the instructions and request link. Remove the category selector if no longer needed. Keep identification documents out of email and GitHub.
- Keep the current host running during the transition. Back up DNS settings. Verify ownership in the GitHub account or organisation Pages settings, then save www.instatmalaysia.com under the repository Pages custom domain before changing web DNS. No CNAME file is included for the initial preview.
- Set the www CNAME at the DNS provider to OWNER.github.io without a path. For the bare domain follow GitHub’s current apex record instructions. Preserve email and verification records. Once the certificate is ready, enable Enforce HTTPS. Check both hostnames and existing bookmarks. Restore the previous web records if rollback is needed.

[GitHub custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Editing

Edit the root HTML pages directly. The homepage is index.html. Update news.html and the relevant topic page when publishing an announcement. Put new images in assets and supply meaningful alt text. Update repeated navigation and footer links across all nine pages together. The legacy folders contain only forwarding pages.

After editing page text, run `python3 tools/reindex.py` from the repository root and commit assets/search.js with the pages. The script uses only Python's standard library. The site runs without Python. Search uses the local index. The illustration in assets/site.js is a mathematical illustration of a Gaussian mixture with decorative markers. It does not report measurements.

## Sources

- [ISMy](https://www.instatmalaysia.com/) supplied the institutional history, logo, community archive, seminar material, awards, membership notices and webinar posters. The logo file is unchanged. Community images and posters are optimised for web viewing.
- [JOSMA at Universiti Malaya](https://ejournal.um.edu.my/index.php/JOSMA) supplied the journal cover and bibliographic listings for volume 8, issue 2.
- [Royal Statistical Society](https://rss.org.uk/) informed the organisation of the navigation. The design and code are original.

Rights to institutional materials remain with their respective owners.
