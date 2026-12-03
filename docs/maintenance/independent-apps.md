# Independent applications

ACCESS and Perspectiva were extracted from Cytocausal commit `e3c8c8fbef81a8a3c40dff539c02c8cccef9abf4` with `git subtree split`, preserving each application’s commit history.

| Application | Repository | Production | Vercel project ID |
| --- | --- | --- | --- |
| ACCESS Explorer | https://github.com/SonghaiFan/access | https://access.songhai.site | prj_CUvDQcDfaW1SWMy9GcXKchU3fg70 |
| Perspectiva | https://github.com/SonghaiFan/perspectiva | https://perspectiva.songhai.site | prj_gPVQADKZkIGNVDUznXtFkW8y8xBf |

Both apps pin the three public npm packages at the same exact version. Their lockfiles record registry URLs and integrity. Version `0.1.0-alpha.1` uses the same archives distributed with the original GitHub Release.

For an update, verify the published archives with `node scripts/release/verify.mjs --registry` in Cytocausal, install the exact version in each application, then check the production build and browser tests.

Dataset files and original browser tests were retained. ACCESS changes its displayed name and metadata; both apps default their documentation link to the public Cytocausal site. Runtime graph functionality stays in the shared library. The previous Vercel project IDs and domain aliases remain attached to the respective applications.
