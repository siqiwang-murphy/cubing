# Cube Club

Cube Club is a static 3×3 algorithm trainer with an interactive beginner tutorial, a full-width introduction on the home screen, and four CFOP steps: Cross, F2L, OLL, and PLL.

The beginner tutorial has its own `#beginner` page with the same step-by-step cube controls. Algorithm cards have a quick learning-status button: start learning, mark learned, then reset. Marking a case learned records a known solution using the same local/account progress storage as the animation dialog.

## Run locally

Serve this folder over HTTP rather than opening `index.html` directly, so Supabase authentication can use a valid site origin. For example, with Python installed:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Algorithm sources

Cross opens directly to four animated example setups, without lesson text. The examples follow [J Perm's cross fundamentals](https://jperm.net/3x3/cfop/cross) and [CubeSkills' bottom-cross advice](https://www.cubeskills.com/uploads/pdf/tutorials/optimising-the-beginners-method.pdf), checked on 29 November 2026, including the flipped-edge sequence `F' D R' D'`. They are fixed setups, not an exhaustive cross algorithm set or a solver for user-entered scrambles. The 119 F2L/OLL/PLL cases are unchanged.

The 41 F2L cases use the numbering and algorithms from [Cube Resolver](https://www.cuberesolver.com/en/f2l), checked on 29 November 2026. They support 3D playback, custom algorithms, and learning progress. Case previews show the top, front, and right faces so lower-layer pieces remain visible. Each setup preserves the white cross and the other solved pairs.

Each of the 57 OLL and 21 PLL cases has three built-in choices: J Perm's main algorithm and two distinct alternatives selected by descending SpeedCubeDB community votes. A custom algorithm, when present, is option 1; the built-in choices follow it.

Sources checked on 28 November 2026:

- [J Perm OLL](https://jperm.net/algs/oll) and [PLL](https://jperm.net/algs/pll).
- [SpeedCubeDB OLL](https://speedcubedb.com/a/3x3/OLL) and [PLL](https://speedcubedb.com/a/3x3/PLL). Each alternative includes its case URL, vote count, and community rank in [algorithm-variants.js](./algorithm-variants.js).

Community votes indicate preference among SpeedCubeDB voters, rather than measured worldwide usage. Duplicate spellings are excluded by combining adjacent turns and ignoring initial/final cube rotations. The vote counts are a snapshot; the app does not fetch them at runtime. Every selected sequence was checked against its named case in the app's cube model, including setup orientation and solving playback.

## ZB practice

Start with the cross and three F2L pairs. Open `#zb/zbls` to practice the last slot or `#zb/zbll` to practice the last layer. The [ZB method overview](https://www.speedsolving.com/wiki/index.php/ZB_Method) explains how the two stages fit together.

- [ZBLS](https://www.speedsolving.com/wiki/index.php/ZBLS): 302 cases grouped by the positions of the front-right pair. The setup leaves a Sune after playback so the yellow cross is visible before ZBLL.
- [ZBLL](https://www.speedsolving.com/wiki/index.php/ZBLL): 472 cases grouped by corner orientation. The 21 PLL cases are available only under CFOP.

The [practice sequences](./zb-algorithms.js) were generated locally by searching short insertion sequences and combining compatible moves, including existing OLL and PLL algorithms. Each case has three choices. The original ZB solution is first; both alternatives work from the same setup. Different ZBLS insertions can leave different ZBLL patterns. Numbers within groups are local to Cube Club. These are practice solutions, not a specific speedcuber’s repertoire or a ranking by speed. The [case tests](./tests/cfop-cases.cjs) check distinct setups, preserved pieces and playback results.

## Configure accounts

Account creation uses Supabase email/password authentication and a unique username profile. Signed-in users' algorithm learning statuses and custom algorithms are synced to their account.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). If you already set up accounts, run the updated script again to add the progress table.
3. Copy the project URL and its **publishable key** into `supabase-config.js`. The publishable key is intended for browser use; never put a `service_role` key in this site.
4. In Supabase Authentication settings, enable email/password sign-in and email confirmations. Add redirect patterns such as `http://localhost:8000/**` and `https://your-site.example/**` to the allowed redirect URLs.
5. Deploy the static files to HTTPS. The account dialog will explain when Supabase configuration is missing.

The profile and progress tables are protected by row-level security. Supabase Auth handles passwords and email verification; this site never stores passwords itself. Learning statuses continue to be saved in the browser when signed out.
