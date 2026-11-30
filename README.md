# Push Pull Cult

A no-dependency starter website for building a training plan around a user's
training path, weekly availability, and equipment, with age and body weight
recorded in the plan summary.

## Design

"Your Ritual" is the shared slogan across the page title, hero, supporting brand
labels, calls to action, and footer. Training headings and instructions remain
descriptive.

Black backgrounds, bone-coloured text, and muted red accents take their direction
from the supplied dagger-and-ribbon logo in `assets/push-pull-cult-logo.png`.
The original attachment is not modified. The logo is stored locally so the site
does not depend on the chat attachment location.

Condensed headings and italic serif accents pair with readable sans-serif workout
text. Google Fonts are optional; local font fallbacks are provided. Forms, focus
states, selected options, and workout cards use the same dark theme on desktop
and mobile, with reduced-motion preferences respected.

## Run locally

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript;
no build step or package installation is required.

## Deploy on Render

The root `render.yaml` configures a Render static site, not a backend web server.
Its build command copies only the website and assets into `dist/`; repository
metadata, documentation, and deployment configuration are not published.
No dependencies, environment variables, or start command are required.

1. Push this project to a GitHub repository.
2. Sign in to Render and choose **New > Blueprint**.
3. Connect the repository, select the `main` branch, and apply the Blueprint.
4. Wait for deployment and open the URL Render assigns to the static site.

Pushes to the connected branch automatically deploy updates. The generated
`dist/` folder is ignored by Git; continue editing the root website files.

## First-version flow

1. Choose powerlifting, bodybuilding, CrossFit, HYROX, or general fitness.
2. Select an age range (16–20 through 96–100), body weight (30–250 kg in
   1 kg increments), weekly training days, 1–6 weeks of programming (default 1),
   and available equipment.
3. Generate a separate plan for every requested week: one sport-specific workout per selected training day,
   with named exercises, sets and reps or durations, and rest guidance.
4. Edit the answers to try another plan.

Workouts are arranged across suggested weekdays for 2–6 sessions. Powerlifting
includes squat, bench, and deadlift practice even in the two-day schedule.
Higher-frequency weeks include lighter accessory, technique, or recovery days.
Each workout includes warm-up and effort guidance in the plan notes.

Every scheduled day contains **eight exercises**, including recovery days.
Training days separate the main session from a sport-specific accessory block:

- **Powerlifting:** paused squats, close-grip bench, unilateral leg work,
  hamstring curls, triceps, upper-back work, and bracing for lift carryover.
  Strength accessories use 1–2 controlled sets, generally 6–8 reps; technique
  and upper-back work stay lighter.
- **Bodybuilding:** leg extensions/curls, chest and rear-delt flyes, lateral
  raises, arm work, calves, and hip machines. Main-day accessories generally
  use two controlled 10–15-rep sets; lighter days use one easy set.
- **CrossFit:** strict pulling, unilateral leg strength, carries, hollow holds,
  shoulder taps, scaled burpees, and short shuttle efforts for strength and
  work capacity. Accessory work is separate from conditioning rounds.
- **HYROX:** ski conditioning, sled push/drag patterns, carries, step-ups,
  wall-ball preparation, and lower-leg work for repeatable race movement.
  Specialist stations explicitly offer alternatives, such as a stationary
  bike, incline treadmill walk, or seated cable row.
- **New to training:** simple commercial-gym machines including leg press,
  chest/shoulder press, seated row, lat pulldown, leg curl/extension, calves,
  hip abduction, and abdominal crunch. Learn setup with gym staff, use light
  resistance, and start accessories at one easy set. Machines are distributed
  across the schedule, not all included on every day.

Side-specific prescriptions specify reps or
time per arm, leg, or side. Complete both sides equally, starting with the less
confident side, and use balance support where needed.

Eight exercises does not mean eight hard lifts. Accessory volume and effort
follow the discipline and session, with supported unilateral alternatives.
Circuit instructions explicitly exclude accessories from repeated rounds.
Accessories stay at their listed dose across the program; only specified
main-work targets progress.

Recovery days contain easy walking/cardio plus seven individually named,
unloaded breathing and mobility drills. They remain gentle, do not escalate
week to week, and can be shortened or skipped if uncomfortable.

Exercise variations follow the selected equipment. "Bodyweight only" takes
precedence over other selections; no selection also uses bodyweight variations.
Machine and cable variants require "Full gym"; dumbbell, barbell, cardio-only,
and bodyweight selections do not receive machine accessories unless the relevant
equipment is selected. Full gym assumes common commercial-gym machines; if one
is missing, rebuild with dumbbell or bodyweight equipment for alternatives.
Specialist HYROX equipment is optional even with Full gym selected. Unloaded
movement drills are foundations, not equivalent replacements for loaded
machines or race stations.
Powerlifting without a barbell is explicitly labelled as foundation work rather
than competition-lift practice. A rack, bench, and safe setup are still required
for barbell squat and bench work. HYROX plans are introductory preparation, not
full race simulations.

## Multi-week progression

The program keeps familiar exercises and the selected weekly schedule. Main work
has numeric weekly targets; lighter accessories, technique sessions, and recovery
work remain easy rather than automatically increasing every exercise.

- **Powerlifting — strength:** add one rep per main set in weeks 2, 4, and 6.
  In weeks 3 and 5, return to baseline reps and only take the smallest resistance
  increase if the previous targets were controlled and recovery is adequate.
- **Bodybuilding — muscle growth / lean size:** build reps through weeks 1–3,
  conditionally increase resistance while resetting reps in week 4, then rebuild
  reps in weeks 5–6. Nutrition and recovery also affect results; lean gains are not
  guaranteed.
- **CrossFit — strength and fitness:** alternate extra main-lift reps in weeks
  2/4/6 with more conditioning time or intervals in weeks 3/5.
- **HYROX — fitness:** gradually extend run/walk durations without requiring
  faster pacing or reducing recovery.
- **New to training — fitness and confidence:** alternate small aerobic-duration
  increases with extra reps in familiar foundation movements.

Weeks are proposed targets, not automatic prescriptions: repeat or reduce work
if technique or recovery is not ready. Resistance/difficulty increases also apply
to available dumbbell or bodyweight variations, not just barbells. The app does
not track completed workouts, guarantee results, or calculate lifting loads from
age or body weight. Shorter programs use the same opening weeks as longer ones.

The generated program is a starting point, not medical advice or a substitute
for coaching appropriate to an individual's ability and health.
Age and weight are currently displayed in the summary, not used to prescribe
exercise intensity or loads.

## Powerlifting reference

The user-supplied **Special Olympics Oregon 8–11 Week Training Plan –
Powerlifting**, based on the **2022 Special Olympics Powerlifting Coaching Guide**,
informs the original introductory routines:

- PDF pages 16–20: realistic scheduling, individual needs, fatigue, and recovery.
- Pages 23–26: technique-first training, gradual progression, and low-frequency
  full-body training.
- Pages 28–31: varying session difficulty and separating lower- and upper-body
  work in a four-day split.
- Page 39: warm-up, safe equipment setup, and controlled technique.

Two-day weeks use separated full-body sessions; three-day weeks insert a light
technique day. Four-day weeks separate lower/upper work on Monday/Tuesday and
Thursday/Friday. Five- and six-day selections add recovery sessions without
increasing the number of lifting days. Four-day lifting is explicitly intended
for users already accustomed to regular lifting.

The source is written for Special Olympics coaching, not every website user.
These routines apply general principles, not copied tables, and are not an
8–11-week competition cycle or an individualized prescription. Training history,
current lift performance, and recovery capacity are not collected, so the site
does not infer experience from age, calculate weights from body weight, or
prescribe advanced percentage-based loading. Progression is conditional on
technique and recovery, rather than an automatic weight increase.

The PDF stays outside the website; only its title, page references, and a summary
of the principles used are displayed.
