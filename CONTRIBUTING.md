# Contributing to Work Playbook

Thank you for helping. This guide explains how to propose a change, how entries are structured, and what we check before merging.

Contributions are welcome from anyone, whatever your background. You do not need to be an expert to fix a typo, add an example from your own experience, or translate a section.

## Ways to contribute

- **Report a problem**: an unclear sentence, a broken link, a wrong date, or a missing reference. Open an issue.
- **Improve an existing entry**: fix wording, add a clearer example, or add a limitation you have seen in practice.
- **Translate**: bring the English and Vietnamese versions closer together, or translate an entry that is missing in one language.
- **Add a new entry**: a method, a workflow, or a template. Check [`taxonomy.md`](taxonomy.md) first to see where it belongs.
- **Share a real example**: a short case from your own work, with personal details removed.

## Before you start

1. Read [`taxonomy.md`](taxonomy.md). It defines the three entry types (framework, method, workflow), the folder layout, the frontmatter fields, and the `order` rule.
2. Search existing issues and entries to avoid duplicates.
3. For a new entry or a large change, open an issue first to agree on the scope. This saves time for both of us.

## Language rules

- The Vietnamese text in `content/vi/` is the source. Write or update it first.
- The English text in `content/en/` follows the same folder structure and file names.
- If you change one language, either update the other in the same pull request, or open an issue noting that the translation needs to catch up.
- Keep technical terms in their common English form when Vietnamese readers search for them (for example, WIP limit, Definition of Done, Sprint). Explain them in plain language the first time they appear.

## Structure of an entry

Every method entry follows the same seven sections, in this order:

1. **Bối cảnh ra đời / Background**: where and when the approach emerged.
2. **Nỗi đau cần giải quyết / Problem it solves**: what was going wrong before it existed.
3. **Nguyên lý cốt lõi / Core principles**: the main ideas, without a long list of rules.
4. **Artifact đi kèm / Artifacts**: the documents, boards, or outputs it uses.
5. **Khi nào nên dùng / When to use it**, and **Khi nào không nên dùng / When not to use it**.
6. **Ví dụ trong dự án thật / Example**: a concrete, plausible case.
7. **Giới hạn và mốc tiếp theo / Limits and what comes next**: where the approach falls short and what it led to.

Each entry ends with a **Tham khảo / References** section. See the sourcing rules below.

Frontmatter must include `title`, `type`, `family`, `domain`, `period`, `order`, and `tags`. Use `status: emerging` for material that is changing quickly, and add a short status note at the top of the page.

## Writing guidelines

- **Explain the problem before the solution.** Readers should understand why a method exists before they see its steps.
- **Be honest about limits.** Every method has situations where it fails. Say so.
- **Use examples that a non-expert can follow.** If you mention code or tools, explain the idea in plain language first.
- **Avoid hype and absolutes.** Words like "always", "best", or "revolutionary" usually need evidence or should be removed.
- **Keep sentences short.** Use lists and tables only when the content is genuinely a list or a comparison.
- **Do not include private information.** Remove client names, internal figures, company secrets, and personal details. Use generic examples where needed.

## Sources and copyright

- Write in your own words. Do not copy paragraphs, tables, or figures from books, courses, or articles, even if they are freely available.
- Cite the source you relied on in the **Tham khảo / References** section, with the author, title, year, and the section or page where possible.
- If you use a source whose license matters (for example, the Scrum Guide under CC BY-SA), mention it in the references.
- If you are not sure whether something can be reused, do not use it. Describe the idea and cite the source instead.

Contributions are licensed under [CC BY-SA 4.0](LICENSE-CONTENT) for content and [MIT](LICENSE) for templates and code. By submitting a pull request, you agree to license your contribution this way.

## Pull request checklist

Before you open a pull request, check that:

- [ ] The entry is in the correct folder, with a name that follows the naming rule in `taxonomy.md`.
- [ ] The frontmatter is complete and `family` is in the table in `taxonomy.md`.
- [ ] `order` is correct for the entry's year, and other entries are renumbered if needed.
- [ ] All seven sections are present, or the missing ones are noted in the pull request.
- [ ] Internal links point to files that exist.
- [ ] A references section is included, and sources are cited properly.
- [ ] No private or confidential information is included.
- [ ] If you changed the Vietnamese text, the English text is updated or an issue is opened for it.
- [ ] `python tools/check_content.py` reports no errors.

## Review process

- A maintainer will review the pull request, usually within one week. Reviews may ask for changes in wording, structure, or sources. This is normal and is about quality, not about you.
- Discussion happens in the pull request. Be respectful and focus on the content.
- Once approved, the change is merged. Your name will be listed in the contributors section of the repository.

## Conduct

Be respectful. Assume good intent. Criticise ideas, not people. Harassment, personal attacks, and discrimination of any kind are not allowed, and maintainers may remove comments or contributors who repeatedly break these rules.

## Questions

If you are not sure about anything, open an issue and ask. A question is a useful contribution too.

## Building and publishing the site

The website in `site/` is generated from `content/`. Do not edit the generated HTML by hand.

### Adding or changing content

1. Write in `content/vi/` first, then write the English version in `content/en/` with the same folder structure and file names.
2. Check the structure and frontmatter:

   ```powershell
   python tools\check_content.py
   ```

   This reports errors (missing fields, wrong `parent`, duplicate `order`, unknown `family`) and warnings (missing translations). Errors must be fixed before committing. The script also regenerates `ARTIFACTS.md`, the index of all artifacts, so commit that file together with your content changes.
3. Build the site locally and check the result:

   ```powershell
   python tools\build_site.py
   ```

   The build should print one `built ...` line per page for each language. Any traceback means the build failed; fix it before pushing.
4. Commit the content, `ARTIFACTS.md`, and any tool changes together. Commit both languages in the same change where possible.

### What not to commit

- `site/vi/` and `site/en/` are generated. They are listed in `.gitignore` and rebuilt by the deploy workflow. Keep those two lines in `.gitignore`.
- Do not commit `.wrangler/` (local Wrangler cache).

### Deployment

Pushing to `master` runs the **Deploy site** workflow, which builds the site and deploys it to Cloudflare Pages. Check the Actions tab after each push.

### Security headers and scripts

The site sends a strict Content Security Policy from `site/_headers`. In particular, `script-src 'self'` blocks inline scripts.

- Do not add inline `<script>` blocks or `onclick=` attributes. Put JavaScript in a file under `site/assets/` and load it with `src`.
- Do not add `'unsafe-inline'` to `script-src`.
- Inline `style` attributes and stylesheets from `'self'` or the allowed font hosts are fine.
- CSP errors only appear on the deployed site, not when opening files locally. After changing `_headers` or scripts, open the deployed page and check the browser Console for CSP or MIME-type errors.