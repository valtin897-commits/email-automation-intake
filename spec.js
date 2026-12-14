/* Question list for the reusable email automation project brief (quote + build discovery).
   Question types: single, multi, text, longtext, email, date, select.
   "showIf" hides a question until an earlier answer matches. */
(function () {
  var NS = ['not_sure', 'Not sure yet'];
  var TZ = ['UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Anchorage',
    'America/Toronto', 'America/Mexico_City', 'America/Sao_Paulo', 'Europe/London', 'Europe/Dublin', 'Europe/Paris',
    'Europe/Berlin', 'Europe/Madrid', 'Europe/Rome', 'Europe/Amsterdam', 'Europe/Athens', 'Europe/Istanbul',
    'Africa/Cairo', 'Africa/Johannesburg', 'Africa/Lagos', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore',
    'Asia/Hong_Kong', 'Asia/Tokyo', 'Asia/Seoul', 'Australia/Sydney', 'Pacific/Auckland']
    .map(function (z) { return [z, z.replace(/_/g, ' ')]; }).concat([NS]);
  var WORKFLOW_TEMPLATE = 'Workflow 1: name\n' +
    '- Starts when / data we have at that moment:\n' +
    '- Who gets it (filters or segments):\n' +
    '- Emails in order, with the wait between them:\n' +
    '- Branches (for example, if they click or buy):\n' +
    '- Stops when / can they enter again:\n\n' +
    'Workflow 2: name\n- …';

  window.INTAKE_SPEC = {
    version: 2,
    brand: { name: 'Email automation project brief' },
    steps: [
      {
        id: 'project', label: 'You and the goal', title: 'Tell us about you and what you want automated',
        intro: 'This brief gives us what we need to prepare a quote and start building. “Not sure yet” is always a fine answer.',
        questions: [
          { id: 'businessName', type: 'text', label: 'Business or organization name', max: 120, autocomplete: 'organization' },
          { id: 'contactName', type: 'text', label: 'Your name', max: 120, autocomplete: 'name' },
          { id: 'contactEmail', type: 'email', label: 'Contact email', required: true, max: 200, autocomplete: 'email', help: 'Where we send the quote and any questions.' },
          { id: 'website', type: 'text', label: 'Website address (if you have one)', max: 200, help: 'Just the web address, for example www.example.com.' },
          { id: 'goal', type: 'single', label: 'Main goal', required: true, options: [
            ['lead_followup', 'Follow up with new leads'], ['onboarding', 'Welcome and onboard new customers'],
            ['winback', 'Win back past customers'], ['events', 'Follow up after events or calls'],
            ['reminders', 'Send reminders (bookings, invoices, renewals)'], ['newsletter', 'Regular newsletters or announcements'],
            ['other', 'Something else'], NS] },
          { id: 'goalOther', type: 'text', label: 'Describe it in a few words', max: 200, showIf: { field: 'goal', in: ['other'] } },
          { id: 'currentProcess', type: 'longtext', label: 'How is this handled today?', max: 1500, rows: 4,
            help: 'For example: “I email each new enquiry by hand” or “Nothing happens yet”.' },
          { id: 'success', type: 'multi', label: 'What would success look like?', help: 'Choose any that apply.', options: [
            ['replies', 'More replies'], ['bookings', 'More bookings or calls'], ['sales', 'More sales'],
            ['time', 'Less manual work'], ['ontime', 'On-time payments or attendance'], NS] },
          { id: 'successNote', type: 'longtext', label: 'Something we can measure? (optional)', max: 1000,
            help: 'For example: “reply to every enquiry within 10 minutes” or “10 extra bookings a month”.' }
        ]
      },
      {
        id: 'tools', label: 'Tools and accounts', title: 'Which tools are involved?',
        intro: 'Name the real tools if you know them. We will check how to connect them.',
        questions: [
          { id: 'platform', type: 'single', label: 'Where do you send email from today?', options: [
            ['gmail', 'Gmail / Google Workspace'], ['outlook', 'Outlook / Microsoft 365'], ['mailchimp', 'Mailchimp'],
            ['hubspot', 'HubSpot'], ['klaviyo', 'Klaviyo'], ['other_platform', 'Another email platform'],
            ['none', 'Nothing yet'], NS] },
          { id: 'platformOther', type: 'text', label: 'Which platform?', max: 120, showIf: { field: 'platform', in: ['other_platform'] } },
          { id: 'tools', type: 'multi', label: 'Which tools should connect to the automation?', help: 'Choose any that apply.', options: [
            ['website', 'Website'], ['crm', 'Customer list or CRM'], ['forms', 'Web forms'], ['store', 'Online store'],
            ['calendar', 'Calendar or booking'], ['payments', 'Payments or invoicing'], ['sheets', 'Spreadsheets'],
            ['helpdesk', 'Helpdesk'], ['none', 'None of these'], NS] },
          { id: 'toolsDetail', type: 'longtext', label: 'Names or web addresses of those tools', max: 1500, rows: 4,
            help: 'For example: “website on Shopify (example.com), bookings in Calendly, customers in a Google Sheet”. No passwords or keys.' },
          { id: 'existingAutomation', type: 'single', label: 'Do you already have any email automation?', options: [
            ['none', 'No, this is new'], ['keep', 'Yes, and it should stay as it is'], ['change', 'Yes, and it needs changes'],
            ['replace', 'Yes, and it should be replaced'], NS] },
          { id: 'existingAutomationNote', type: 'longtext', label: 'What exists, and what should happen to it?', max: 1000,
            showIf: { field: 'existingAutomation', in: ['keep', 'change', 'replace'] } }
        ]
      },
      {
        id: 'audience', label: 'Audience', title: 'Who will receive the emails?',
        intro: 'Describe the audience. Please don’t paste lists of people or any customer data.',
        questions: [
          { id: 'audienceType', type: 'multi', label: 'Who are they?', required: true, help: 'Choose any that apply.', options: [
            ['customers', 'Existing customers'], ['leads', 'Leads or prospects'], ['subscribers', 'Newsletter subscribers'],
            ['attendees', 'Event attendees'], ['internal', 'My own team'], NS] },
          { id: 'audienceSource', type: 'multi', label: 'Where do their details come from?', help: 'Choose any that apply.', options: [
            ['crm', 'A customer list or CRM'], ['forms', 'Web forms'], ['sheet', 'A spreadsheet'],
            ['purchases', 'Purchases or bookings'], ['manual', 'Added by hand'], NS] },
          { id: 'permission', type: 'single', label: 'How did these people agree to hear from you?',
            help: 'Asked for customers, leads, subscribers and attendees. This is for planning only, not legal advice.',
            showIf: { field: 'audienceType', in: ['customers', 'leads', 'subscribers', 'attendees'] }, options: [
              ['opted_in', 'They opted in to marketing emails'], ['relationship', 'Existing relationship, no explicit opt-in'],
              ['transactional', 'Only service or transactional messages'], ['mixed', 'It differs between groups'], NS] },
          { id: 'permissionNote', type: 'longtext', label: 'Describe how permission was collected (optional)', max: 1000,
            showIf: { field: 'audienceType', in: ['customers', 'leads', 'subscribers', 'attendees'] },
            help: 'For example: “tick box on the sign-up form” or “customers who bought in the last 2 years”.' },
          { id: 'listSize', type: 'single', label: 'Roughly how many people in total?', options: [
            ['lt100', 'Under 100'], ['100_1k', '100 to 1,000'], ['1k_10k', '1,000 to 10,000'],
            ['gt10k', 'Over 10,000'], NS] },
          { id: 'sendVolume', type: 'text', label: 'Roughly how many emails or events per day or month?', max: 200,
            help: 'For example: “about 20 new leads a week” or “500 emails a month”. A guess is fine.' },
          { id: 'regions', type: 'text', label: 'Which countries or regions are they in?', max: 200 },
          { id: 'audienceLanguages', type: 'text', label: 'Which languages do they speak?', max: 200 }
        ]
      },
      {
        id: 'workflows', label: 'Workflows', title: 'What automations do you need?',
        intro: 'One workflow is one automation, such as “welcome new customers”. A rough description is enough. Say “to be decided” for anything you don’t know yet.',
        questions: [
          { id: 'workflowCount', type: 'single', label: 'How many separate automations do you have in mind?', options: [
            ['one', 'Just one'], ['two_three', '2 to 3'], ['four_six', '4 to 6'], ['seven_plus', '7 or more'], NS] },
          { id: 'workflowDetails', type: 'longtext', label: 'Describe each workflow', max: 5000, rows: 10, placeholder: WORKFLOW_TEMPLATE,
            help: 'For each one: what starts it and what information you have then, who should get it, the emails in order with waits between them, any branches, and when it stops or may start again. You can copy the layout shown in the box.' },
          { id: 'trigger', type: 'single', label: 'For the main workflow, what starts it?', options: [
            ['form', 'Someone fills in a form'], ['purchase', 'A purchase'], ['signup', 'A sign-up'],
            ['date', 'A date or schedule'], ['manual', 'I start it by hand'], ['status', 'A status or tag changes'], NS] },
          { id: 'emailCount', type: 'single', label: 'For the main workflow, how many emails?', options: [
            ['one', '1 email'], ['few', '2 to 3 emails'], ['several', '4 to 6 emails'], ['many', '7 or more'], NS] },
          { id: 'delays', type: 'single', label: 'How far apart should they be?', showIf: { field: 'emailCount', in: ['few', 'several', 'many'] }, options: [
            ['same_day', 'Same day'], ['days', 'Every 1 to 2 days'], ['weekly', 'About weekly'], ['custom', 'Varies by step'], NS] },
          { id: 'stopOn', type: 'multi', label: 'Stop an automation for a person when…', help: 'Choose any that apply.', options: [
            ['reply', 'They reply'], ['unsubscribe', 'They unsubscribe'], ['purchase', 'They buy'], ['booking', 'They book'],
            ['bounce', 'An email bounces'], NS] },
          { id: 'reentry', type: 'single', label: 'Can the same person go through it again?', options: [
            ['once', 'No, only once'], ['later', 'Yes, after some time has passed'], ['every', 'Yes, every time they trigger it'], NS] }
        ]
      },
      {
        id: 'timing', label: 'Timing and alerts', title: 'When should emails go out, and who hears about problems?',
        intro: 'These keep the automation polite and safe.',
        questions: [
          { id: 'timezone', type: 'select', label: 'Time zone', detect: true, options: TZ },
          { id: 'window', type: 'single', label: 'When may emails go out?', options: [
            ['business', 'Business hours, weekdays'], ['mornings', 'Mornings'], ['evenings', 'Evenings'],
            ['anytime', 'Any time'], NS] },
          { id: 'quietHours', type: 'text', label: 'Any quiet hours or days to avoid?', max: 200, help: 'For example: “nothing at night or on public holidays”.' },
          { id: 'failureRoute', type: 'single', label: 'If something fails…', options: [
            ['notify', 'Tell us right away'], ['retry', 'Retry, then tell us'], ['pause', 'Pause everything and tell us'], NS] },
          { id: 'alertTo', type: 'text', label: 'Who should be told about problems?', max: 200, help: 'A name, role or email address.' },
          { id: 'handoff', type: 'longtext', label: 'When should a person take over from the automation?', max: 1000,
            help: 'For example: “when someone replies with a question” or “when a payment fails”.' }
        ]
      },
      {
        id: 'content', label: 'Content and AI', title: 'What about the email content?',
        intro: 'Tell us what you already have and who writes what.',
        questions: [
          { id: 'contentOwner', type: 'single', label: 'Who writes the emails?', options: [
            ['supplied', 'I supply the finished copy'], ['edit', 'I write a draft, you edit it'],
            ['write', 'You write it for me'], ['mixed', 'A mix'], NS] },
          { id: 'referenceLinks', type: 'longtext', label: 'Links to examples or reference material (optional)', max: 1000,
            help: 'Web links only, please. Don’t upload or paste private files.' },
          { id: 'assets', type: 'multi', label: 'Which brand assets do you have?', help: 'Choose any that apply.', options: [
            ['logo', 'Logo'], ['images', 'Images'], ['templates', 'Email templates'], ['brand', 'Brand guide'],
            ['none', 'Nothing yet'], NS] },
          { id: 'tone', type: 'text', label: 'How should the emails sound?', max: 200, help: 'For example: “warm and plain” or “formal”.' },
          { id: 'cta', type: 'text', label: 'What should readers do, and where should they go?', max: 300,
            help: 'For example: “schedule a call at example.com/call”.' },
          { id: 'personalization', type: 'multi', label: 'What should be filled in for each person?', help: 'Choose any that apply.', options: [
            ['first_name', 'First name'], ['company', 'Company'], ['product', 'Product or service'],
            ['date', 'Dates (booking, renewal)'], ['custom', 'Other details'], ['none', 'No personalization'], NS] },
          { id: 'personalizationNote', type: 'text', label: 'Any other details to fill in?', max: 300, showIf: { field: 'personalization', in: ['custom'] } },
          { id: 'offers', type: 'single', label: 'Will the emails include an offer or discount?', options: [
            ['no', 'No'], ['maybe', 'Maybe'], ['yes', 'Yes'], NS] },
          { id: 'offerNote', type: 'text', label: 'What is the offer?', max: 300, showIf: { field: 'offers', in: ['yes', 'maybe'] } },
          { id: 'contentLanguages', type: 'text', label: 'Which languages should the emails be in?', max: 200 },
          { id: 'useAI', type: 'single', label: 'Should AI help write or manage any of it?', options: [
            ['yes', 'Yes, AI can help'], ['no', 'No, people only'], NS] },
          { id: 'aiScope', type: 'multi', label: 'Where can AI help?', showIf: { field: 'useAI', in: ['yes'] }, options: [
            ['drafting', 'Drafting email copy'], ['subjects', 'Subject lines'], ['personalizing', 'Personalizing messages'],
            ['triage', 'Sorting replies'], NS] },
          { id: 'aiApproval', type: 'single', label: 'Who approves what AI produces?', showIf: { field: 'useAI', in: ['yes'] }, options: [
            ['every', 'A person approves every email'], ['first', 'A person approves the first run, then it is automatic'],
            ['sample', 'A person spot-checks'], NS] }
        ]
      },
      {
        id: 'sender', label: 'Sender and domain', title: 'Who do the emails come from?',
        intro: 'Never include passwords or access keys here. We will arrange access safely later. Not knowing is fine.',
        questions: [
          { id: 'senderName', type: 'text', label: 'Sender name people will see', max: 120, help: 'For example: “Sam at Example Co”.' },
          { id: 'fromAddress', type: 'email', label: 'Address the emails are sent from', max: 200 },
          { id: 'replyRoute', type: 'single', label: 'Where should replies go?', options: [
            ['same', 'The same address'], ['shared', 'A shared inbox'], ['crm', 'Into our customer system'],
            ['address', 'A different address'], NS] },
          { id: 'replyAddress', type: 'email', label: 'Reply address', max: 200, showIf: { field: 'replyRoute', in: ['address'] } },
          { id: 'domainOwner', type: 'single', label: 'Who owns the website domain you send from?', options: [
            ['me', 'I do'], ['team', 'Someone on my team'], ['provider', 'A web agency or IT provider'], ['none', 'I don’t have a domain'], NS] },
          { id: 'domainAccess', type: 'single', label: 'Can someone change the domain’s settings (DNS) when needed?', options: [
            ['yes', 'Yes'], ['other', 'Yes, but someone else must do it'], ['no', 'No'], NS] },
          { id: 'senderSetup', type: 'single', label: 'Is the sending address already set up with your email provider?', options: [
            ['yes', 'Yes'], ['partly', 'Partly'], ['no', 'No'], NS] }
        ]
      },
      {
        id: 'readiness', label: 'Setup and testing', title: 'What is needed to get started and finish?',
        intro: 'This tells us what is ready and what still has to be arranged.',
        questions: [
          { id: 'accessOwner', type: 'single', label: 'Who can give us access to the accounts involved?', options: [
            ['me', 'I can'], ['team', 'Someone on my team'], ['provider', 'An outside provider'], ['mixed', 'It differs by tool'], NS] },
          { id: 'accessNote', type: 'longtext', label: 'Who, and for which tools? (names or roles only)', max: 1000, showIf: { field: 'accessOwner', in: ['team', 'provider', 'mixed'] } },
          { id: 'docs', type: 'multi', label: 'What do you have that could help?', help: 'We will ask for any files later. Share only sanitized samples, never real customer data.', options: [
            ['docs', 'Written documentation'], ['samples', 'Sample data with names removed'], ['screens', 'Screenshots of current setup'],
            ['none', 'None of these'], NS] },
          { id: 'testApprover', type: 'text', label: 'Who tests and approves it before it goes live?', max: 120 },
          { id: 'acceptance', type: 'longtext', label: 'How will we know it’s done and working?', max: 1000, help: 'For example: “a test lead receives all 3 emails on schedule”.' },
          { id: 'deadline', type: 'date', label: 'Target launch date', help: 'Leave blank if there is no fixed date.' },
          { id: 'dependencies', type: 'longtext', label: 'Anything the launch depends on? (optional)', max: 1000 }
        ]
      },
      {
        id: 'quote', label: 'Quote details', title: 'Last bit: scope, budget and final notes',
        intro: 'This helps us prepare a quote. A quote is an estimate for you to review, not an automatic commitment.',
        questions: [
          { id: 'budget', type: 'single', label: 'Budget for the build', help: 'Any currency. A rough range is fine.', options: [
            ['b_lt1k', 'Under 1,000'], ['b_1_3k', '1,000 to 3,000'], ['b_3_10k', '3,000 to 10,000'], ['b_gt10k', 'Over 10,000'], NS] },
          { id: 'recurringBudget', type: 'single', label: 'Monthly budget for email software and services', help: 'Separate from the build.', options: [
            ['r_lt50', 'Under 50 a month'], ['r_50_200', '50 to 200 a month'], ['r_gt200', 'Over 200 a month'], NS] },
          { id: 'deliverables', type: 'multi', label: 'What do you want from us?', help: 'Choose any that apply.', options: [
            ['build', 'Build the automations'], ['copy', 'Write the email copy'], ['design', 'Design the email templates'],
            ['migration', 'Move existing contacts or automations'], ['training', 'Training or documentation'], NS] },
          { id: 'support', type: 'single', label: 'Help after launch', options: [
            ['none', 'None, hand it over'], ['fixes', 'Fix problems if they come up'], ['monthly', 'Ongoing monthly support'], NS] },
          { id: 'privacy', type: 'multi', label: 'Privacy requirements', help: 'Choose any that apply.', options: [
            ['no_sharing', 'Keep my data private to the team'], ['regional', 'Regional privacy rules apply'],
            ['retention', 'Delete data after the project'], ['no_ai_training', 'No AI training on my content'],
            ['none', 'No special requirements'], NS] },
          { id: 'privacyNote', type: 'longtext', label: 'Anything else on privacy or security? (optional)', max: 1000 },
          { id: 'mustHaves', type: 'longtext', label: 'Anything else that is a must-have? (optional)', max: 1500 },
          { id: 'approver', type: 'text', label: 'Who decides on the quote? (name or role)', max: 120 }
        ]
      }
    ]
  };
})();
