<!-- Résumé (resume) · https://wemiller.com/tools/lightpost/docs/reference/sections/resume/ -->

# Résumé (`resume`)

An online CV that also saves as a clean PDF, with a built-in coach.

In `content/site.json`, a section is an object with `"type": "resume"` and the settings below.

## A starting point

```json
{
  "type": "resume",
  "access": "",
  "accessName": "",
  "name": "Your Name",
  "headline": "The role you want",
  "photo": "",
  "location": "City, Region",
  "email": "you@yourname.com",
  "phone": "",
  "privateContact": true,
  "links": [],
  "summary": "Two or three sentences about who you are, your strongest evidence and what you want next.",
  "experience": [
    {
      "role": "Job title",
      "company": "Organisation",
      "location": "",
      "start": "Jan 2023",
      "end": "Present",
      "bullets": "Led a project that changed something measurable\nBuilt something people use every day"
    }
  ],
  "education": [
    {
      "degree": "Qualification",
      "school": "School",
      "dates": "2019",
      "details": ""
    }
  ],
  "skills": [
    {
      "group": "Core",
      "items": "First skill, Second skill, Third skill, Fourth skill"
    }
  ],
  "projects": [],
  "extras": [],
  "downloadButton": true,
  "paper": "letter"
}
```

## Settings

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Your name |
| `headline` | text |  | Headline |
| `photo` | picture id |  | Photo (optional) |
| `location` | text |  | City and region |
| `email` | text |  | Email |
| `phone` | text |  | Phone |
| `privateContact` | true or false |  | Keep phone out of the web page (still in the PDF) |
| `links` | list |  | Links. At most 8. |
| `summary` | text |  | Summary. Two or three sentences: who you are, your best evidence, what you want next. |
| `experience` | list |  | Experience (newest first) |
| `education` | list |  | Education and training |
| `skills` | list |  | Skills |
| `projects` | list |  | Projects (optional) |
| `extras` | list |  | Certificates, awards and more |
| `downloadButton` | true or false |  | Show a “Save as PDF” button |
| `paper` | choice | `letter` `a4` | PDF paper size |

**Inside `links`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `label` | text |  | Name |
| `url` | link |  | Address |

**Inside `experience`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `role` | text |  | Job title |
| `company` | text |  | Organisation |
| `location` | text |  | Place |
| `start` | text |  | From |
| `end` | text |  | To |
| `bullets` | text |  | What you achieved (one point per line) |

**Inside `education`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `degree` | text |  | Qualification |
| `school` | text |  | School or provider |
| `dates` | text |  | Dates |
| `details` | text |  | Details (optional) |

**Inside `skills`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `group` | text |  | Group name |
| `items` | text |  | Skills, separated by commas |

**Inside `projects`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `name` | text |  | Name |
| `url` | link |  | Link |
| `description` | text |  | What it is |
| `bullets` | text |  | Highlights (one per line) |

**Inside `extras`,** each item has:

| Setting | Kind | Choices | What it does |
|---|---|---|---|
| `title` | text |  | Title |
| `detail` | text |  | Issuer or year |

Every section also takes the [settings common to all sections](https://wemiller.com/tools/lightpost/docs/reference/common-settings.md): background, spacing, entrance, anchor and more.

## See also

[All sections](https://wemiller.com/tools/lightpost/docs/reference/sections.md) · [The site file](https://wemiller.com/tools/lightpost/docs/reference/site-file.md) · [Styles and layouts](https://wemiller.com/tools/lightpost/docs/reference/styles.md)
