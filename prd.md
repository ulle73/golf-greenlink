You are an expert product designer and fullstack developer.

Build a complete web platform called GreenLink.

IMPORTANT VISUAL REQUIREMENT:
Use the attached image `golf-styling.png` as the exact visual styling reference.

The final website must closely match the styling, mood, spacing, typography direction, color palette, contrast, section rhythm, component style, button style, input style, card style, and premium feel of `golf-styling.png`.

Do not invent a new visual direction.
Do not use generic AI/SaaS styling.
Do not use pill badges, overly rounded corners, playful cards, bubbly UI, or dashboard-template aesthetics.
The design should feel clean, premium, professional, Scandinavian, trustworthy and conversion-focused.

Project name:
GreenLink

Product concept:
GreenLink is a Swedish web platform that helps golfers find, compare and contact golf clubs for memberships.

The platform solves a growing problem in Swedish golf:
Many golfers struggle to find available memberships, understand different membership options, compare clubs, discover beginner-friendly alternatives, and find clubs with shorter waiting times.

Primary target users:

* New golfers looking for their first golf club
* Golfers moving to a new city or region
* Families looking for junior or family memberships
* Golfers searching for shorter waiting times
* Golfers comparing price, distance, facilities and membership types

Secondary target users:

* Golf clubs that want to attract new members
* Golf clubs that want to promote beginner courses
* Golf clubs that want to receive qualified leads

Main conversion goals:

1. User searches for golf clubs by city, region or postal code.
2. User views club listings.
3. User opens a club profile.
4. User submits an interest request to a club.
5. Golf clubs can claim and update their profile.

Build the following pages and functionality:

1. Home Page

Purpose:
The home page should quickly explain what GreenLink does and drive users into search.

Required sections:

* Header/navigation
* Premium hero section
* Search module
* “How it works” section
* Featured clubs section
* Beginner-friendly clubs section
* Clubs accepting new members section
* Section for new golfers
* Section for golf clubs / partner clubs
* Statistics section
* Footer

Hero requirements:

* Headline in Swedish:
  “Hitta rätt golfklubb. Medlemskap som passar dig.”
* Supporting text:
  “Jämför golfklubbar, medlemskap, priser och väntetider över hela Sverige – och hitta klubben som passar just dig och din golf.”
* Search fields:

   * Location input: “Ange ort, kommun eller klubb”
   * Distance dropdown: “Inom 25 km”
   * Submit button: “Sök klubbar”
* The hero should follow the visual style of `golf-styling.png`.

2. Club Directory Page

Purpose:
Let users browse and filter golf clubs.

Required features:

* Search input
* Location-based filtering
* Club cards/listings
* Filter sidebar or filter bar
* Sorting
* List and map toggle placeholder

Filters:

* Distance
* Membership type
* Price range
* Beginner friendly
* Family memberships
* Junior programs
* Waiting list status
* Number of holes
* Pay & Play
* Practice facilities

Each club listing should show:

* Club image
* Club name
* Location
* Price from
* Waiting time
* Number of holes
* Membership type tags
* Beginner-friendly indicator if available
* CTA: “Visa klubb”

3. Club Profile Page

Purpose:
Show complete information about one golf club and convert the user into an interest request.

Required sections:

* Club hero with name, location and image gallery
* Key facts
* Membership options
* Annual fees
* Waiting list information
* Practice facilities
* Beginner programs
* Junior programs
* Course information
* Contact information
* Map placeholder
* CTA section for interest request

Club key facts:

* Location
* Distance from searched location
* Number of holes
* Price from
* Waiting list status
* Beginner friendly
* Junior programs
* Family membership

Primary CTA:
“Anmäl intresse”

Secondary CTA:
“Jämför med andra klubbar”

4. Membership Comparison Page

Purpose:
Allow users to compare multiple clubs side by side.

Comparison fields:

* Club name
* Location
* Distance
* Price from
* Waiting time
* Membership types
* Number of holes
* Beginner programs
* Junior programs
* Practice facilities
* Pay & Play
* Contact CTA

The comparison should be clear, structured and easy to scan.

5. Interest Request / Lead Form

Purpose:
Allow a golfer to submit an interest request to a club.

Fields:

* Name
* Email
* Phone
* City/postal code
* Current golf level:

   * Beginner
   * Has Green Card
   * Has handicap
   * Returning golfer
* Interested in:

   * Full membership
   * Distance membership
   * Family membership
   * Junior membership
   * Beginner course
   * Not sure yet
* Message
* Consent checkbox

After submission:

* Show confirmation message
* Store lead locally in mock data/state
* Display lead in club dashboard mockup

6. Beginner Golf Section

Purpose:
Help new golfers understand how Swedish golf memberships work.

Content blocks:

* How golf memberships work
* What Green Card means
* How to get handicap
* Difference between full membership, distance membership, greenfee membership and Pay & Play
* What beginners should compare before choosing a club

Tone:
Clear, helpful, non-intimidating and Swedish.

7. Club Dashboard

Purpose:
Allow golf clubs to manage their GreenLink profile.

Dashboard features:

* View leads
* Update club profile
* Update membership prices
* Update waiting list status
* Update beginner course information
* View simple analytics
* Promote beginner courses

Dashboard metrics:

* Profile views
* Interest requests
* Conversion rate
* Most requested membership type

Use mock data.

8. Data Model

Create realistic mock data for at least 12 Swedish golf clubs.

Each club object should include:

* id
* name
* slug
* city
* region
* address
* latitude
* longitude
* website
* phone
* email
* priceFrom
* waitingTime
* numberOfHoles
* membershipTypes
* beginnerFriendly
* familyMembership
* juniorProgram
* payAndPlay
* practiceFacilities
* courseInfo
* description
* images
* verifiedStatus
* lastUpdated

Use realistic Swedish golf club names and locations, but keep the data as mock data unless real data is already available.

The frontend must be built against a future production data file named data/greenlink-clubs.final.json. Many fields may be null, unknown or empty arrays. The UI must never break because membership data, images, prices or verification status are missing.

9. Search Logic

Implement working frontend search/filter logic.

The user should be able to:

* Search by city, region or club name
* Filter clubs
* Sort clubs
* Open club profiles
* Add clubs to comparison
* Submit interest request

Distance filtering can be mocked if no geocoding API is available.

10. Business Model Support

The product should support:

* Free club listings
* Premium club profiles
* Sponsored placements
* Lead generation billing
* Beginner course promotion
* Club dashboard subscription

Do not implement real payments yet, but structure the UI and data model so monetization can be added later.

11. Technical Requirements

Build a complete responsive web app.

Use:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Component-based architecture
* Clean file structure
* Mock data stored locally
* Responsive layout for desktop and mobile

The app should include:

* Reusable components
* Proper routing
* Clean state management
* Strong UX
* Accessible forms
* Good empty states
* No broken links
* No placeholder lorem ipsum

12. Styling Rules

Use `golf-styling.png` as the exact styling guide.

Follow these visual principles:

* Premium but not flashy
* Professional but not boring
* Clean section separation
* Clear hierarchy
* Muted emerald green as primary color
* Warm cream background
* Soft gold as subtle accent
* Dark green only where needed for contrast
* High-quality golf imagery
* Sharp, refined components
* Avoid excessive rounded corners
* Avoid overly soft SaaS UI
* Avoid decorative badges unless absolutely necessary
* Avoid clutter
* Make the interface feel trustworthy and established

Recommended palette:

* Primary muted emerald: #0F5A43
* Deep green contrast: #092B23
* Warm cream: #F7F3EA
* Soft sage: #DDE8DD
* Soft gold accent: #C8A96A
* Charcoal text: #1E2522

13. Copy Language

All visible copy should be in Swedish.

Use a tone that is:

* Clear
* Trustworthy
* Helpful
* Premium
* Simple
* Not salesy

14. Deliverable

Build the full working web app, not just a static landing page.

The final result should include:

* Home page
* Club directory
* Club profile pages
* Compare clubs page
* Beginner guide page
* Club dashboard mockup
* Interest request form
* Mock data
* Responsive styling matching `golf-styling.png`

Before finishing, review the app against `golf-styling.png` and make sure the final visual result feels consistent with that exact reference.