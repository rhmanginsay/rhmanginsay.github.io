# Ralph Manginsay
Personal Website

The online CV is in `index.html`. Open it in any browser to preview it locally. Its style and interactions are in `style.css` and `site.js`. The GitHub Pages address is https://rhmanginsay.github.io/.

## Add a work sample in GitHub

1. Open `portfolio` in your repository. Choose **Add file → Upload files** and select your sample.
2. Use a descriptive filename such as `education-policy-brief.pdf`. Write a short commit message and save the change. A commit is a saved version of the repository.
3. List the sample in `portfolio/README.md` with a one-line summary and your contribution. Link to the filename using Markdown, for example `[Education policy brief](education-policy-brief.pdf)`.
4. To link from the GitHub copy of the CV, add a link under the matching entry in `index.html`, for example `<a class="text-link" href="portfolio/education-policy-brief.pdf">Read the policy brief</a>`.

Keep employer-owned material, restricted datasets, and identifying interview information out of shared work samples unless you have permission to distribute them. A private GitHub URL requires the visitor to have access to the repository.

## Add gallery media

Add an entry to the media list in `gallery.js`. Use an ISO date (`YYYY-MM-DD`) to keep entries sorted newest first. Set `thumbnail` to an image in `portfolio/gallery/` and `href` to the full image or a public video URL. The homepage displays up to five entries and `gallery.html` displays the complete list.
