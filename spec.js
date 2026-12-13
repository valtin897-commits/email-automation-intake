window.INTAKE_SPEC = {
 "version": 1,
 "brand": {
  "name": "Automation Studio"
 },
 "steps": [
  {
   "id": "goal",
   "label": "Goal and tools",
   "title": "What should this automation achieve?",
   "intro": "Pick what fits best. “Not sure yet” is always a fine answer.",
   "questions": [
    {
     "id": "goal",
     "type": "single",
     "label": "Main goal",
     "required": true,
     "options": [
      [
       "lead_followup",
       "Follow up with new leads"
      ],
      [
       "onboarding",
       "Welcome and onboard new customers"
      ],
      [
       "winback",
       "Win back past customers"
      ],
      [
       "events",
       "Follow up after events or calls"
      ],
      [
       "reminders",
       "Send reminders (bookings, invoices, renewals)"
      ],
      [
       "other",
       "Something else"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "goalOther",
     "type": "text",
     "label": "Describe it in a few words",
     "max": 200,
     "showIf": {
      "field": "goal",
      "in": [
       "other"
      ]
     }
    },
    {
     "id": "success",
     "type": "multi",
     "label": "What would success look like?",
     "help": "Choose any that apply.",
     "options": [
      [
       "replies",
       "More replies"
      ],
      [
       "bookings",
       "More bookings or calls"
      ],
      [
       "sales",
       "More sales"
      ],
      [
       "time",
       "Less manual work"
      ],
      [
       "ontime",
       "On-time payments or attendance"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "successNote",
     "type": "longtext",
     "label": "Anything to add about success? (optional)",
     "max": 1000
    },
    {
     "id": "platform",
     "type": "single",
     "label": "Where do you send email from today?",
     "options": [
      [
       "gmail",
       "Gmail / Google Workspace"
      ],
      [
       "outlook",
       "Outlook / Microsoft 365"
      ],
      [
       "mailchimp",
       "Mailchimp"
      ],
      [
       "hubspot",
       "HubSpot"
      ],
      [
       "klaviyo",
       "Klaviyo"
      ],
      [
       "other_platform",
       "Another platform"
      ],
      [
       "none",
       "Nothing yet"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "platformOther",
     "type": "text",
     "label": "Which platform?",
     "max": 120,
     "showIf": {
      "field": "platform",
      "in": [
       "other_platform"
      ]
     }
    },
    {
     "id": "tools",
     "type": "multi",
     "label": "Which tools should connect to it?",
     "help": "Choose any that apply.",
     "options": [
      [
       "crm",
       "CRM"
      ],
      [
       "calendar",
       "Calendar or booking"
      ],
      [
       "forms",
       "Web forms"
      ],
      [
       "sheets",
       "Spreadsheets"
      ],
      [
       "payments",
       "Payments or invoicing"
      ],
      [
       "helpdesk",
       "Helpdesk"
      ],
      [
       "none",
       "None of these"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    }
   ]
  },
  {
   "id": "audience",
   "label": "Audience",
   "title": "Who will receive the emails?",
   "intro": "Please describe the audience here. Don’t paste lists of people or any customer data.",
   "questions": [
    {
     "id": "audienceType",
     "type": "single",
     "label": "Who are they?",
     "required": true,
     "options": [
      [
       "customers",
       "Existing customers"
      ],
      [
       "leads",
       "Leads or prospects"
      ],
      [
       "subscribers",
       "Newsletter subscribers"
      ],
      [
       "attendees",
       "Event attendees"
      ],
      [
       "internal",
       "My own team"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "audienceSource",
     "type": "single",
     "label": "Where do their details come from?",
     "options": [
      [
       "crm",
       "My CRM"
      ],
      [
       "forms",
       "Web forms"
      ],
      [
       "sheet",
       "A spreadsheet"
      ],
      [
       "purchases",
       "Purchases"
      ],
      [
       "manual",
       "Added by hand"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "permission",
     "type": "single",
     "label": "How did these people agree to hear from you?",
     "help": "Only asked for leads, subscribers and event attendees.",
     "showIf": {
      "field": "audienceType",
      "in": [
       "leads",
       "subscribers",
       "attendees"
      ]
     },
     "options": [
      [
       "opted_in",
       "They opted in to marketing emails"
      ],
      [
       "relationship",
       "Existing relationship, no explicit opt-in"
      ],
      [
       "transactional",
       "Only service or transactional messages"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "volume",
     "type": "single",
     "label": "Roughly how many people?",
     "options": [
      [
       "lt100",
       "Under 100"
      ],
      [
       "100_1k",
       "100 to 1,000"
      ],
      [
       "1k_10k",
       "1,000 to 10,000"
      ],
      [
       "gt10k",
       "Over 10,000"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    }
   ]
  },
  {
   "id": "sequence",
   "label": "Sequence",
   "title": "What starts it, and how should it run?",
   "intro": "A rough shape is enough. We’ll refine it together.",
   "questions": [
    {
     "id": "trigger",
     "type": "single",
     "label": "What starts the sequence?",
     "options": [
      [
       "form",
       "Someone fills in a form"
      ],
      [
       "purchase",
       "A purchase"
      ],
      [
       "signup",
       "A sign-up"
      ],
      [
       "date",
       "A date or schedule"
      ],
      [
       "manual",
       "I start it by hand"
      ],
      [
       "status",
       "A status or tag changes"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "emailCount",
     "type": "single",
     "label": "How many emails?",
     "options": [
      [
       "one",
       "1 email"
      ],
      [
       "few",
       "2 to 3 emails"
      ],
      [
       "several",
       "4 to 6 emails"
      ],
      [
       "many",
       "7 or more"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "delays",
     "type": "single",
     "label": "How far apart should they be?",
     "showIf": {
      "field": "emailCount",
      "in": [
       "few",
       "several",
       "many"
      ]
     },
     "options": [
      [
       "same_day",
       "Same day"
      ],
      [
       "days",
       "Every 1 to 2 days"
      ],
      [
       "weekly",
       "About weekly"
      ],
      [
       "custom",
       "Varies by step"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "timezone",
     "type": "select",
     "label": "Time zone",
     "detect": true,
     "options": [
      [
       "UTC",
       "UTC"
      ],
      [
       "America/New_York",
       "America/New York"
      ],
      [
       "America/Chicago",
       "America/Chicago"
      ],
      [
       "America/Denver",
       "America/Denver"
      ],
      [
       "America/Los_Angeles",
       "America/Los Angeles"
      ],
      [
       "America/Anchorage",
       "America/Anchorage"
      ],
      [
       "America/Toronto",
       "America/Toronto"
      ],
      [
       "America/Mexico_City",
       "America/Mexico City"
      ],
      [
       "America/Sao_Paulo",
       "America/Sao Paulo"
      ],
      [
       "Europe/London",
       "Europe/London"
      ],
      [
       "Europe/Dublin",
       "Europe/Dublin"
      ],
      [
       "Europe/Paris",
       "Europe/Paris"
      ],
      [
       "Europe/Berlin",
       "Europe/Berlin"
      ],
      [
       "Europe/Madrid",
       "Europe/Madrid"
      ],
      [
       "Europe/Rome",
       "Europe/Rome"
      ],
      [
       "Europe/Amsterdam",
       "Europe/Amsterdam"
      ],
      [
       "Europe/Athens",
       "Europe/Athens"
      ],
      [
       "Europe/Istanbul",
       "Europe/Istanbul"
      ],
      [
       "Africa/Cairo",
       "Africa/Cairo"
      ],
      [
       "Africa/Johannesburg",
       "Africa/Johannesburg"
      ],
      [
       "Africa/Lagos",
       "Africa/Lagos"
      ],
      [
       "Asia/Dubai",
       "Asia/Dubai"
      ],
      [
       "Asia/Kolkata",
       "Asia/Kolkata"
      ],
      [
       "Asia/Singapore",
       "Asia/Singapore"
      ],
      [
       "Asia/Hong_Kong",
       "Asia/Hong Kong"
      ],
      [
       "Asia/Tokyo",
       "Asia/Tokyo"
      ],
      [
       "Asia/Seoul",
       "Asia/Seoul"
      ],
      [
       "Australia/Sydney",
       "Australia/Sydney"
      ],
      [
       "Pacific/Auckland",
       "Pacific/Auckland"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "window",
     "type": "single",
     "label": "When may emails go out?",
     "options": [
      [
       "business",
       "Business hours, weekdays"
      ],
      [
       "mornings",
       "Mornings"
      ],
      [
       "evenings",
       "Evenings"
      ],
      [
       "anytime",
       "Any time"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    }
   ]
  },
  {
   "id": "content",
   "label": "Content",
   "title": "What about the email content?",
   "intro": "Tell us what you already have, and where AI should or shouldn’t be involved.",
   "questions": [
    {
     "id": "copyStatus",
     "type": "single",
     "label": "Is the email copy written?",
     "options": [
      [
       "ready",
       "Written and ready"
      ],
      [
       "partial",
       "Partly written"
      ],
      [
       "need",
       "I need it written"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "assets",
     "type": "multi",
     "label": "Which assets do you have?",
     "help": "Choose any that apply.",
     "options": [
      [
       "logo",
       "Logo"
      ],
      [
       "images",
       "Images"
      ],
      [
       "templates",
       "Email templates"
      ],
      [
       "brand",
       "Brand guide"
      ],
      [
       "none",
       "Nothing yet"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "personalization",
     "type": "multi",
     "label": "What should be personalized?",
     "help": "Choose any that apply.",
     "options": [
      [
       "first_name",
       "First name"
      ],
      [
       "company",
       "Company"
      ],
      [
       "product",
       "Product or service"
      ],
      [
       "date",
       "Dates (booking, renewal)"
      ],
      [
       "custom",
       "Custom fields"
      ],
      [
       "none",
       "No personalization"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "useAI",
     "type": "single",
     "label": "Should AI help write or manage any of it?",
     "options": [
      [
       "yes",
       "Yes, AI can help"
      ],
      [
       "no",
       "No, people only"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "aiScope",
     "type": "multi",
     "label": "Where can AI help?",
     "showIf": {
      "field": "useAI",
      "in": [
       "yes"
      ]
     },
     "options": [
      [
       "drafting",
       "Drafting email copy"
      ],
      [
       "subjects",
       "Subject lines"
      ],
      [
       "personalizing",
       "Personalizing messages"
      ],
      [
       "triage",
       "Sorting replies"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "aiApproval",
     "type": "single",
     "label": "Who approves what AI produces?",
     "showIf": {
      "field": "useAI",
      "in": [
       "yes"
      ]
     },
     "options": [
      [
       "every",
       "A person approves every email"
      ],
      [
       "first",
       "A person approves the first run, then it is automatic"
      ],
      [
       "sample",
       "A person spot-checks"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    }
   ]
  },
  {
   "id": "routing",
   "label": "Stops and routing",
   "title": "When should it stop, and where do replies go?",
   "intro": "These keep the automation polite and safe.",
   "questions": [
    {
     "id": "stopOn",
     "type": "multi",
     "label": "Stop the sequence when…",
     "help": "Choose any that apply.",
     "options": [
      [
       "reply",
       "Someone replies"
      ],
      [
       "unsubscribe",
       "Someone unsubscribes"
      ],
      [
       "purchase",
       "Someone buys"
      ],
      [
       "booking",
       "Someone books"
      ],
      [
       "bounce",
       "An email bounces"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "replyRoute",
     "type": "single",
     "label": "Where should replies go?",
     "options": [
      [
       "me",
       "My own inbox"
      ],
      [
       "shared",
       "A shared inbox"
      ],
      [
       "crm",
       "Into my CRM as a task"
      ],
      [
       "address",
       "A specific address"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "replyAddress",
     "type": "email",
     "label": "Reply address",
     "max": 200,
     "showIf": {
      "field": "replyRoute",
      "in": [
       "address"
      ]
     }
    },
    {
     "id": "failureRoute",
     "type": "single",
     "label": "If something fails…",
     "options": [
      [
       "notify",
       "Tell me right away"
      ],
      [
       "retry",
       "Retry, then tell me"
      ],
      [
       "pause",
       "Pause everything and tell me"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "routingNote",
     "type": "longtext",
     "label": "Anything else about stops or routing? (optional)",
     "max": 1000
    }
   ]
  },
  {
   "id": "about",
   "label": "About you",
   "title": "Last bit: about you and the project",
   "intro": "Only an email address is needed so we can reply. Everything else is optional.",
   "questions": [
    {
     "id": "businessName",
     "type": "text",
     "label": "Business name",
     "max": 120,
     "autocomplete": "organization"
    },
    {
     "id": "contactName",
     "type": "text",
     "label": "Your name",
     "max": 120,
     "autocomplete": "name"
    },
    {
     "id": "contactEmail",
     "type": "email",
     "label": "Contact email",
     "required": true,
     "max": 200,
     "autocomplete": "email"
    },
    {
     "id": "budget",
     "type": "single",
     "label": "Budget range",
     "help": "Any currency. A rough range is fine.",
     "options": [
      [
       "b_lt1k",
       "Under 1,000"
      ],
      [
       "b_1_3k",
       "1,000 to 3,000"
      ],
      [
       "b_3_10k",
       "3,000 to 10,000"
      ],
      [
       "b_gt10k",
       "Over 10,000"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "deadline",
     "type": "date",
     "label": "Target date",
     "help": "Leave blank if there is no fixed date."
    },
    {
     "id": "mustHaves",
     "type": "longtext",
     "label": "Must-haves (optional)",
     "max": 1500
    },
    {
     "id": "privacy",
     "type": "multi",
     "label": "Privacy requirements",
     "help": "Choose any that apply.",
     "options": [
      [
       "no_sharing",
       "Keep my data private to the team"
      ],
      [
       "gdpr",
       "GDPR or similar rules apply"
      ],
      [
       "retention",
       "Delete data after the project"
      ],
      [
       "no_ai_training",
       "No AI training on my content"
      ],
      [
       "none",
       "No special requirements"
      ],
      [
       "not_sure",
       "Not sure yet"
      ]
     ]
    },
    {
     "id": "privacyNote",
     "type": "longtext",
     "label": "Anything else on privacy? (optional)",
     "max": 1000
    },
    {
     "id": "approver",
     "type": "text",
     "label": "Who signs off on the plan? (name or role)",
     "max": 120
    }
   ]
  }
 ]
};
