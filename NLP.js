const originalQuestions = [
  {
    q: "Project management is best defined as:",
    opts: [
      "The routine supervision of daily departmental tasks",
      "The process of hiring and firing staff",
      "A financial accounting technique for tracking expenses",
      "The application of knowledge, skills, tools, and techniques to project activities to meet requirements and objectives"
    ],
    ans: 3
  },
  {
    q: "The traditional \"triple constraint\" (iron triangle) of project management consists of:",
    opts: [
      "Risk, quality, and communication",
      "Leadership, power, and conflict",
      "Scope, time, and cost",
      "Planning, executing, and closing"
    ],
    ans: 2
  },
  {
    q: "The entire collection of projects and programmes an organisation undertakes to achieve its strategic objectives is called a:",
    opts: [
      "Project",
      "Portfolio",
      "Programme",
      "Work Breakdown Structure"
    ],
    ans: 1
  },
  {
    q: "In which organisational structure does the project manager have the LOWEST level of formal authority?",
    opts: [
      "Weak matrix",
      "Functional",
      "Balanced matrix",
      "Projectized"
    ],
    ans: 1
  },
  {
    q: "A \"balanced matrix\" structure is best described as one in which:",
    opts: [
      "Authority leans heavily towards the functional manager",
      "Authority is shared roughly equally between functional and project managers",
      "Authority leans heavily towards the project manager",
      "There is no project manager at all"
    ],
    ans: 1
  },
  {
    q: "According to the lecture note, the choice of project management technology/tools should mainly be matched to:",
    opts: [
      "The personal preference of the project sponsor alone",
      "The nationality of the project team",
      "The size and complexity of the project",
      "The colour scheme of the organisation's logo"
    ],
    ans: 2
  },
  {
    q: "The process group in which detailed scope, schedule, budget, and other plans are developed is:",
    opts: [
      "Initiating",
      "Planning",
      "Monitoring and Controlling",
      "Closing"
    ],
    ans: 1
  },
  {
    q: "Project team planning is best described as:",
    opts: [
      "The process of firing underperforming staff",
      "The process of determining what roles are needed and how people will be organised before work begins",
      "A financial technique for estimating project cost",
      "A method for closing out vendor contracts"
    ],
    ans: 1
  },
  {
    q: "A RACI chart classifies each person's involvement in a task using which four categories?",
    opts: [
      "Reward, Authority, Control, Influence",
      "Ready, Active, Complete, Incomplete",
      "Risk, Analysis, Cost, Impact",
      "Responsible, Accountable, Consulted, Informed"
    ],
    ans: 3
  },
  {
    q: "Two common failures that a well-planned project team avoids are role ambiguity and:",
    opts: [
      "Excessive documentation",
      "Too much stakeholder engagement",
      "Excessive use of technology",
      "Overloading (too few people assigned to too much work)"
    ],
    ans: 3
  },
  {
    q: "Expectancy Theory suggests that motivation depends on:",
    opts: [
      "Whether effort will lead to performance, and performance will lead to a valued reward",
      "The size of the project's budget alone",
      "The project manager's personal popularity",
      "The number of team members assigned to a task"
    ],
    ans: 0
  },
  {
    q: "Power derived from respect and loyalty earned through personal relationships and character is called:",
    opts: [
      "Legitimate power",
      "Coercive power",
      "Reward power",
      "Referent power"
    ],
    ans: 3
  },
  {
    q: "The Thomas-Kilmann model identifies how many conflict-handling styles?",
    opts: [
      "Three",
      "Four",
      "Six",
      "Five"
    ],
    ans: 3
  },
  {
    q: "Project managers typically spend the majority of their working time:",
    opts: [
      "Performing technical tasks alone",
      "Filling out tax forms",
      "Communicating: writing reports, holding meetings, negotiating, and briefing sponsors",
      "Attending unrelated training courses"
    ],
    ans: 2
  },
  {
    q: "In the basic communication process model described in the note, the person who encodes and transmits a message is called the:",
    opts: [
      "Sender",
      "Receiver",
      "Channel",
      "Feedback loop"
    ],
    ans: 0
  },
  {
    q: "Brief, structured meetings focused on progress, plans, and obstacles, often conducted daily, are known as:",
    opts: [
      "Status/stand-up meetings",
      "Change Control Board meetings",
      "Project audits",
      "Procurement negotiations"
    ],
    ans: 0
  },
  {
    q: "The number of possible communication channels in a project team of n people is:",
    opts: [
      "n²",
      "2n",
      "n(n − 1)/2",
      "n + 1"
    ],
    ans: 2
  },
  {
    q: "In the communication process, the receiver turning the message back into meaning is known as:",
    opts: [
      "Decoding",
      "Encoding",
      "Transmitting",
      "Filtering"
    ],
    ans: 0
  },
  {
    q: "Adding people to a project multiplies coordination effort mainly because:",
    opts: [
      "Each person needs a separate budget",
      "Meetings become shorter",
      "The number of communication channels grows much faster than the team",
      "Feedback is no longer possible"
    ],
    ans: 2
  },
  {
    q: "Recording decisions and action items from every meeting and circulating minutes promptly is an example of:",
    opts: [
      "Information overload",
      "Documentation discipline",
      "Active listening",
      "Noise"
    ],
    ans: 1
  },
  {
    q: "A feasibility study checks whether an idea is:",
    opts: [
      "Only financially viable",
      "Popular with the general public",
      "Cheaper than all competitors' projects",
      "Technically possible, financially viable, legally permissible, and operationally practical"
    ],
    ans: 3
  },
  {
    q: "Anyone who can affect, or is affected by, a project (such as sponsors, users, or regulators) is called a:",
    opts: [
      "Contractor",
      "Stakeholder",
      "Auditor",
      "Vendor"
    ],
    ans: 1
  },
  {
    q: "Some projects are undertaken regardless of financial return because they are compulsory or strategically essential; this is called:",
    opts: [
      "Scope creep",
      "Strategic alignment / must-do analysis",
      "Resource smoothing",
      "Quality assurance"
    ],
    ans: 1
  },
  {
    q: "A project charter is typically signed off by the:",
    opts: [
      "Newest team member",
      "Project sponsor",
      "External auditor",
      "Competing vendor"
    ],
    ans: 1
  },
  {
    q: "The activity of gathering the detailed needs of stakeholders through interviews, surveys, and workshops is called:",
    opts: [
      "Resource levelling",
      "Quality assurance",
      "Contract closure",
      "Collecting requirements"
    ],
    ans: 3
  },
  {
    q: "A work breakdown structure (WBS) divides the project work by:",
    opts: [
      "Hierarchical decomposition into smaller deliverables and work packages",
      "Chronological sequence of meetings",
      "Staff seniority",
      "Supplier ranking"
    ],
    ans: 0
  },
  {
    q: "Which of the following is listed as a common problem in project scheduling?",
    opts: [
      "Perfect estimation based entirely on historical data",
      "Complete absence of dependencies between activities",
      "Poor estimation, where durations are guessed rather than based on data or expert judgement",
      "Excessive updating of the schedule"
    ],
    ans: 2
  },
  {
    q: "Scheduling two activities that both need the same specialised person or equipment at the same time creates a:",
    opts: [
      "Scope statement",
      "Change request",
      "Quality audit",
      "Resource conflict"
    ],
    ans: 3
  },
  {
    q: "A Gantt chart represents each activity as:",
    opts: [
      "A horizontal bar whose position and length show start date, end date, and duration",
      "A node in a network diagram",
      "A single point on a probability-impact matrix",
      "A row in a risk register only"
    ],
    ans: 0
  },
  {
    q: "In an Activity-on-Arrow (AOA) network diagram:",
    opts: [
      "Each activity is represented by a box",
      "There are no arrows used at all",
      "Each activity is represented by an arrow, and nodes represent events",
      "Nodes represent the project budget"
    ],
    ans: 2
  },
  {
    q: "In the PERT technique, three time estimates are collected for each activity, namely:",
    opts: [
      "Planned, earned, and actual",
      "Fixed, variable, and marginal",
      "Optimistic, most likely, and pessimistic",
      "Forward, backward, and lateral"
    ],
    ans: 2
  },
  {
    q: "A key risk specifically associated with fast-tracking is that:",
    opts: [
      "It always reduces total project cost",
      "Work may need to be redone if an earlier activity later requires a change",
      "It has no effect on project risk at all",
      "It can only be applied to non-critical activities"
    ],
    ans: 1
  },
  {
    q: "Which of the following best distinguishes a Gantt chart from a network diagram, per the lecture note?",
    opts: [
      "A Gantt chart cannot show activity duration",
      "Network diagrams are never used in project scheduling",
      "A network diagram emphasises logical dependencies, while a Gantt chart emphasises timing on a time axis",
      "Gantt charts and network diagrams are exactly the same tool with different names"
    ],
    ans: 2
  },
  {
    q: "Using PERT, an activity with O = 4, M = 6 and P = 14 months has an expected time of:",
    opts: [
      "6 months",
      "8 months",
      "9 months",
      "7 months"
    ],
    ans: 3
  },
  {
    q: "Some texts add a fourth resource category, recognising that access to accurate data, expertise, and lessons from previous projects is itself a resource. This category is called:",
    opts: [
      "Information/knowledge resources",
      "Time",
      "Legal resources",
      "Political resources"
    ],
    ans: 0
  },
  {
    q: "A Responsibility Assignment Matrix (RAM), of which the RACI chart is one form, is used mainly to:",
    opts: [
      "Make resource assignments explicit and avoid duplication or gaps",
      "Estimate project cost",
      "Calculate the critical path",
      "Draft the project charter"
    ],
    ans: 0
  },
  {
    q: "The key distinction between resource levelling and resource smoothing, according to the note, is that:",
    opts: [
      "Levelling may extend the project finish date; smoothing never does",
      "Smoothing may extend the project finish date; levelling never does",
      "Both always extend the project finish date",
      "Neither ever affects the project finish date"
    ],
    ans: 0
  },
  {
    q: "Using the actual cost of a similar past project, scaled for differences, is called:",
    opts: [
      "Bottom-up estimating",
      "Parametric estimating",
      "Analogous estimating",
      "Three-point estimating"
    ],
    ans: 2
  },
  {
    q: "Which cost estimating technique is described as slower but generally more accurate than the others?",
    opts: [
      "Analogous estimating",
      "Bottom-up estimating",
      "Parametric estimating alone",
      "Guesswork"
    ],
    ans: 1
  },
  {
    q: "Earned Value (EV) is best defined as:",
    opts: [
      "What was actually spent, regardless of work completed",
      "The budgeted cost of work scheduled to be done",
      "The budgeted cost of work actually completed by a given date",
      "The total project profit"
    ],
    ans: 2
  },
  {
    q: "According to the quality management distinction, Quality Control is about:",
    opts: [
      "The process only",
      "The organisational structure",
      "The product (is this specific output correct?)",
      "The communication plan"
    ],
    ans: 2
  },
  {
    q: "A Pareto Chart visualises which general rule?",
    opts: [
      "The 50/50 rule",
      "The 80/20 rule",
      "The 90/10 rule",
      "The triple constraint"
    ],
    ans: 1
  },
  {
    q: "The idea behind the Pareto Chart is that roughly 80% of defects/problems usually come from about:",
    opts: [
      "80% of the causes",
      "20% of the causes",
      "50% of the causes",
      "100% of the causes"
    ],
    ans: 1
  },
  {
    q: "Training, process design, and quality planning are examples of which cost category?",
    opts: [
      "Appraisal costs",
      "Prevention costs",
      "Internal failure costs",
      "External failure costs"
    ],
    ans: 1
  },
  {
    q: "The cost of conformance includes:",
    opts: [
      "Internal and external failure costs",
      "Rework and scrap only",
      "Warranty claims only",
      "Prevention and appraisal costs"
    ],
    ans: 3
  },
  {
    q: "An issue, as distinguished from a risk, is best described as:",
    opts: [
      "An event that might happen in the future",
      "A positive opportunity only",
      "A type of quality tool",
      "A problem that has already happened"
    ],
    ans: 3
  },
  {
    q: "Good risk management, according to the note, manages:",
    opts: [
      "Only negative risks",
      "Only positive risks",
      "Both threats and opportunities",
      "Neither threats nor opportunities"
    ],
    ans: 2
  },
  {
    q: "\"Passive acceptance\" of a risk describes a situation where:",
    opts: [
      "A contingency reserve of time or money is specifically set aside",
      "The risk is transferred to an insurance company",
      "The risk is eliminated entirely",
      "No special action is taken because the risk is considered minor"
    ],
    ans: 3
  },
  {
    q: "For positive risks (opportunities), the strategy that mirrors \"avoid\" for threats is called:",
    opts: [
      "Exploit",
      "Enhance",
      "Share",
      "Mitigate"
    ],
    ans: 0
  },
  {
    q: "A well-written risk statement follows which form?",
    opts: [
      "Cause–event–effect",
      "Problem–solution",
      "Input–output",
      "Plan–do–check"
    ],
    ans: 0
  },
  {
    q: "Which of the following best distinguishes a project from routine operations?",
    opts: [
      "A project is always larger and more expensive",
      "A project is temporary and produces a unique output",
      "Operations require planning while projects do not",
      "Operations have a fixed start and end date"
    ],
    ans: 1
  },
  {
    q: "Developing the tenth branch of a bank is still considered a project because:",
    opts: [
      "Banking is always project-based work",
      "The location, team, and constraints differ from previous branches",
      "It repeats the same output indefinitely",
      "It requires no budget limits"
    ],
    ans: 1
  },
  {
    q: "Developing project details in increasing levels of detail as more information becomes available is known as:",
    opts: [
      "Progressive elaboration",
      "Scope creep",
      "Resource smoothing",
      "Gold plating"
    ],
    ans: 0
  },
  {
    q: "In the triple constraint (iron triangle), adding extra scope without increasing time or cost usually forces a compromise on:",
    opts: [
      "Stakeholder identity",
      "Quality",
      "Project duration alone",
      "Organisational structure"
    ],
    ans: 1
  },
  {
    q: "According to Katz’s skill grouping, which skill set is often cited as most decisive because project managers spend most of their time communicating with people?",
    opts: [
      "Technical skills",
      "Human/interpersonal skills",
      "Conceptual/business skills",
      "Financial accounting skills"
    ],
    ans: 1
  },
  {
    q: "Which hierarchy accurately represents the relationship among portfolio, programme, and project?",
    opts: [
      "Project ⊃ Programme ⊃ Portfolio",
      "Programme ⊃ Portfolio ⊃ Project",
      "Portfolio ⊃ Programme ⊃ Project",
      "Portfolio ⊃ Project ⊃ Programme"
    ],
    ans: 2
  },
  {
    q: "A group of related projects managed together to obtain benefits not available when managed separately is a:",
    opts: [
      "Portfolio",
      "Programme",
      "Work package",
      "Sub-project"
    ],
    ans: 1
  },
  {
    q: "On day one in a new organisation, asking \"who controls the budget?\" and \"who assigns and appraises the people?\" primarily helps a project manager determine:",
    opts: [
      "The project’s critical path",
      "How much real authority the role carries",
      "The required discount rate for NPV",
      "The appropriate statistical sampling size"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of operations rather than a project?",
    opts: [
      "Building a new university hostel",
      "Migrating a library catalogue to a new system",
      "Processing daily bank transactions",
      "Writing and defending a final-year thesis"
    ],
    ans: 2
  },
  {
    q: "While the PMLC focuses on how project work is organised and controlled, the SDLC focuses on:",
    opts: [
      "Vendor contract payments",
      "What technical system is being built, from feasibility to maintenance",
      "Staff salary appraisals",
      "Organisational chart design"
    ],
    ans: 1
  },
  {
    q: "Which of the following belongs to a project’s external context?",
    opts: [
      "Organisational structure",
      "Internal IT security policy",
      "National data-protection legislation",
      "Availability of internal staff"
    ],
    ans: 2
  },
  {
    q: "Which of the following belongs to a project’s internal context?",
    opts: [
      "Inflation and exchange rates",
      "Market competition",
      "The organisation’s culture and risk appetite",
      "Government policy on internet data costs"
    ],
    ans: 2
  },
  {
    q: "In which process group is the project charter produced and key stakeholders initially identified?",
    opts: [
      "Planning",
      "Initiating",
      "Executing",
      "Monitoring and Controlling"
    ],
    ans: 1
  },
  {
    q: "Which process group overlaps with execution and runs from the start of work until closing to track variances and manage changes?",
    opts: [
      "Initiating",
      "Planning",
      "Monitoring and Controlling",
      "Closing"
    ],
    ans: 2
  },
  {
    q: "Documenting lessons learned, handing over deliverables, and closing contracts occur mainly during:",
    opts: [
      "Initiating",
      "Planning",
      "Executing",
      "Closing"
    ],
    ans: 3
  },
  {
    q: "Across the project lifecycle, stakeholders’ ability to influence the project is highest at the start, whereas the cost of making changes:",
    opts: [
      "Stays constant throughout",
      "Decreases steadily toward completion",
      "Rises as the project progresses",
      "Drops to zero during execution"
    ],
    ans: 2
  },
  {
    q: "Which characteristic is more typical of an agile approach than a predictive (\"waterfall\") approach?",
    opts: [
      "Detailed plan fixed completely up front",
      "Working increments delivered regularly in short cycles",
      "Main deliverable produced only at the very end",
      "Best suited only to static, unchanging requirements"
    ],
    ans: 1
  },
  {
    q: "Which knowledge area coordinates all other project management areas into one coherent whole?",
    opts: [
      "Scope Management",
      "Integration Management",
      "Resource Management",
      "Quality Management"
    ],
    ans: 1
  },
  {
    q: "Which of the following is a typical output of the Planning process group?",
    opts: [
      "Project charter",
      "Accepted final deliverable",
      "Work breakdown structure (WBS) and schedule",
      "Closed vendor contracts"
    ],
    ans: 2
  },
  {
    q: "In a RACI chart, what rule applies to the Accountable (A) role for any given task?",
    opts: [
      "Every task should have at least two Accountable people",
      "Every task should have exactly one Accountable person",
      "No task needs an Accountable person if Responsible is assigned",
      "Every team member should be Accountable for all tasks"
    ],
    ans: 1
  },
  {
    q: "In Herzberg’s Two-Factor Theory, salary and working conditions are classified as:",
    opts: [
      "Motivators",
      "Hygiene factors",
      "Referent rewards",
      "Expectancy drivers"
    ],
    ans: 1
  },
  {
    q: "According to Herzberg’s Two-Factor Theory, providing strong motivators such as recognition, responsibility, and growth primarily:",
    opts: [
      "Prevents basic workplace dissatisfaction",
      "Creates genuine engagement and satisfaction",
      "Replaces the need for fair working conditions",
      "Eliminates all team conflict"
    ],
    ans: 1
  },
  {
    q: "In Vroom’s Expectancy Theory, if a team member believes their effort will not lead to performance (low expectancy), what happens to motivation?",
    opts: [
      "It increases automatically",
      "It remains unaffected if valence is high",
      "It collapses because motivation is multiplicative",
      "It shifts to referent power"
    ],
    ans: 2
  },
  {
    q: "Which leadership style gives the team wide latitude and works best with skilled, self-directed teams, though it risks drift without guidance?",
    opts: [
      "Autocratic",
      "Laissez-faire",
      "Coercive",
      "Bureaucratic"
    ],
    ans: 1
  },
  {
    q: "Leadership that inspires team members around a shared vision to achieve commitment beyond the minimum is called:",
    opts: [
      "Transactional leadership",
      "Transformational leadership",
      "Autocratic leadership",
      "Laissez-faire leadership"
    ],
    ans: 1
  },
  {
    q: "When a project manager has weak formal authority over borrowed staff, which two power sources are generally most reliable long term?",
    opts: [
      "Coercive and legitimate power",
      "Reward and coercive power",
      "Expert and referent power",
      "Legitimate and punitive power"
    ],
    ans: 2
  },
  {
    q: "In the Thomas-Kilmann model, which conflict-handling style is best when an issue is important and will keep recurring throughout the project?",
    opts: [
      "Avoiding",
      "Collaborating",
      "Accommodating",
      "Competing"
    ],
    ans: 1
  },
  {
    q: "In Tuckman’s team development model, team members begin to agree on ways of working and build trust during:",
    opts: [
      "Forming",
      "Storming",
      "Norming",
      "Adjourning"
    ],
    ans: 2
  },
  {
    q: "For a project team split across time zones like Lagos (UTC+1) and Beijing (UTC+8), which practice helps manage limited overlapping hours?",
    opts: [
      "Scheduling all meetings at 02:00 Lagos time",
      "Rotating meeting times fairly and relying on clear written documentation",
      "Avoiding all asynchronous tools",
      "Eliminating communication protocols"
    ],
    ans: 1
  },
  {
    q: "In the Shannon–Weaver communication model, anything that distorts a message between sender and receiver is called:",
    opts: [
      "Feedback",
      "Decoding",
      "Noise",
      "Encoding"
    ],
    ans: 2
  },
  {
    q: "In the communication process, what turns one-way transmission into real communication by confirming whether a message was understood?",
    opts: [
      "Noise",
      "Feedback",
      "Channel selection",
      "Filtering"
    ],
    ans: 1
  },
  {
    q: "Using technical terms like \"metadata schemas\" with non-technical executives without explanation illustrates a:",
    opts: [
      "Physical barrier",
      "Language and jargon barrier",
      "Storage barrier",
      "Feedback loop"
    ],
    ans: 1
  },
  {
    q: "How many possible two-person communication channels exist in a project team of 10 people?",
    opts: [
      "20",
      "45",
      "90",
      "100"
    ],
    ans: 1
  },
  {
    q: "If a project team grows from 13 people to 16 people, how many additional communication channels are created?",
    opts: [
      "3",
      "42",
      "78",
      "120"
    ],
    ans: 1
  },
  {
    q: "On Mendelow’s power–interest grid, a stakeholder with high power and high interest should be:",
    opts: [
      "Monitored",
      "Kept informed",
      "Managed closely",
      "Kept satisfied only"
    ],
    ans: 2
  },
  {
    q: "On Mendelow’s power–interest grid, a stakeholder with high power and low interest (such as a fund-releasing bursary) is typically:",
    opts: [
      "Managed closely",
      "Kept satisfied",
      "Monitored only",
      "Ignored"
    ],
    ans: 1
  },
  {
    q: "Which of the following is NOT one of the six elements of a communication management plan listed in the lecture note?",
    opts: [
      "Format and frequency",
      "Sender/owner and method of storage",
      "Stakeholder and content",
      "Vendor tax clearance certificate"
    ],
    ans: 3
  },
  {
    q: "A team culture where members can raise bad news or concerns early without fear of blame reflects:",
    opts: [
      "Gold plating",
      "Psychological safety",
      "Resource levelling",
      "Scope creep"
    ],
    ans: 1
  },
  {
    q: "In the TELOS feasibility framework, the \"L\" and \"O\" stand for:",
    opts: [
      "Leadership and Operations",
      "Legal and Operational",
      "Logistics and Output",
      "Liability and Oversight"
    ],
    ans: 1
  },
  {
    q: "Why is project initiation considered the cheapest stage to stop a weak project?",
    opts: [
      "No feasibility study has been done yet",
      "Changes and cancellations early in the project cost far less than late changes",
      "The project charter prevents further spending",
      "Team members are not yet paid"
    ],
    ans: 1
  },
  {
    q: "A project requires an initial investment of ₦6 million and generates a constant cash inflow of ₦1.5 million per year. What is its payback period?",
    opts: [
      "2.5 years",
      "3.0 years",
      "4.0 years",
      "6.0 years"
    ],
    ans: 2
  },
  {
    q: "Which financial selection method discounts future cash flows to present value using a required rate of return?",
    opts: [
      "Payback period",
      "Net present value (NPV)",
      "Return on investment (ROI)",
      "Break-even analysis"
    ],
    ans: 1
  },
  {
    q: "A project is generally acceptable under the Internal Rate of Return (IRR) criterion when its IRR is:",
    opts: [
      "Equal to zero",
      "Lower than the payback period",
      "Higher than the organisation’s required rate of return",
      "Equal to the total cost"
    ],
    ans: 2
  },
  {
    q: "In a weighted scoring model, the weights assigned to evaluation criteria should:",
    opts: [
      "Sum to 1.00 (or 100%)",
      "Be equal for every criterion",
      "Ignore strategic fit",
      "Be set by one person unilaterally"
    ],
    ans: 0
  },
  {
    q: "Which of the following is a specific, testable requirement rather than a vague wish?",
    opts: [
      "\"The repository must be fast\"",
      "\"The repository must return search results within three seconds\"",
      "\"The system should look modern\"",
      "\"Users should like the interface\""
    ],
    ans: 1
  },
  {
    q: "Which three documents together make up the scope baseline?",
    opts: [
      "Charter, risk register, and issue log",
      "Approved scope statement, WBS, and WBS dictionary",
      "Gantt chart, PERT table, and resource histogram",
      "Communication plan, RACI chart, and SLA"
    ],
    ans: 1
  },
  {
    q: "According to the WBS guidelines in the lecture note, what does the 100% rule state?",
    opts: [
      "100% of work packages must take 100 hours",
      "The WBS includes 100% of project work (and nothing outside it), with child elements summing to 100% of their parent",
      "Every team member must work 100% full-time",
      "100% of scope changes must be approved"
    ],
    ans: 1
  },
  {
    q: "When a project team adds extra features the client never requested in an effort to impress them, this is called:",
    opts: [
      "Scope validation",
      "Gold plating",
      "Fast-tracking",
      "Parametric estimating"
    ],
    ans: 1
  },
  {
    q: "Underestimating task durations because planners focus on a best-case scenario is known as:",
    opts: [
      "The planning fallacy",
      "Critical path float",
      "Resource smoothing",
      "Quality assurance"
    ],
    ans: 0
  },
  {
    q: "Which activity dependency means Activity B cannot start until Activity A finishes?",
    opts: [
      "Start-to-Start (SS)",
      "Finish-to-Start (FS)",
      "Finish-to-Finish (FF)",
      "Start-to-Finish (SF)"
    ],
    ans: 1
  },
  {
    q: "In project scheduling, a milestone is best defined as:",
    opts: [
      "The longest activity on the critical path",
      "A significant event or point in the schedule with zero duration",
      "A task with high float",
      "A crash cost slope"
    ],
    ans: 1
  },
  {
    q: "In an Activity-on-Node (AON) network diagram, how are activities and dependencies represented?",
    opts: [
      "Activities are arrows; nodes are budgets",
      "Activities are boxes (nodes); arrows show dependencies",
      "Activities are bars; arrows show costs",
      "Nodes are milestones; arrows have zero length"
    ],
    ans: 1
  },
  {
    q: "In the Critical Path Method (CPM), an activity with ES = 4, EF = 9, LS = 7, and LF = 12 has a float of:",
    opts: [
      "2 days",
      "3 days",
      "4 days",
      "5 days"
    ],
    ans: 1
  },
  {
    q: "Why is the critical path important to a project manager?",
    opts: [
      "It is the path with the fewest activities",
      "It determines the shortest possible project duration, and delays on it delay the project",
      "It contains only activities with high float",
      "It never changes even after schedule compression"
    ],
    ans: 1
  },
  {
    q: "Using PERT, an activity with Optimistic (O) = 2 days, Most Likely (M) = 5 days, and Pessimistic (P) = 14 days has an expected time (TE) of:",
    opts: [
      "5.0 days",
      "6.0 days",
      "7.0 days",
      "8.0 days"
    ],
    ans: 1
  },
  {
    q: "Using the estimates O = 2, M = 5, and P = 14, what is the activity’s standard deviation (σ)?",
    opts: [
      "1.5 days",
      "2.0 days",
      "3.0 days",
      "12.0 days"
    ],
    ans: 1
  },
  {
    q: "When combining sequential PERT activities along a path to compute path uncertainty, which quantity is summed across the path?",
    opts: [
      "Standard deviations (σ) only",
      "Variances (σ²)",
      "Optimistic estimates (O) only",
      "Float values"
    ],
    ans: 1
  },
  {
    q: "Crashing shortens a schedule by adding resources to critical activities (usually increasing cost), whereas fast-tracking shortens a schedule by:",
    opts: [
      "Removing quality checks",
      "Performing normally sequential activities in parallel, increasing rework risk",
      "Extending the project deadline",
      "Delaying critical path tasks"
    ],
    ans: 1
  },
  {
    q: "When crashing a project network, why should you avoid crashing a non-critical activity first even if it has the lowest crash cost per day?",
    opts: [
      "Non-critical activities cannot be crashed",
      "Shortening a non-critical activity does not shorten the overall project duration unless it makes another path critical",
      "Non-critical activities always have zero float",
      "Crashing non-critical tasks violates the 100% rule"
    ],
    ans: 1
  },
  {
    q: "Which of the following best describes a consumable resource compared with a renewable resource?",
    opts: [
      "A staff member available each day",
      "Materials or a fixed budget that are used up as work proceeds",
      "A specialist with expert power",
      "A resource calendar"
    ],
    ans: 1
  },
  {
    q: "A bar chart showing the quantity of a resource required per time period, used to detect over-allocation, is a:",
    opts: [
      "Gantt chart",
      "Resource histogram",
      "Pareto chart",
      "Fishbone diagram"
    ],
    ans: 1
  },
  {
    q: "According to the lecture note, how does the accuracy range of cost estimates behave as a project moves from initiation to detailed planning?",
    opts: [
      "It widens from ±5% to ±75%",
      "It narrows (from −25%/+75% ROM to −5%/+10% definitive)",
      "It remains fixed at ±25%",
      "It becomes less accurate once the WBS is finished"
    ],
    ans: 1
  },
  {
    q: "What is the key difference between a contingency reserve and a management reserve?",
    opts: [
      "Contingency covers unknown risks; management covers known risks",
      "Contingency covers known, accepted risks within the cost baseline; management covers unforeseen work outside the cost baseline under senior management",
      "Both are held exclusively by the project sponsor for scope creep",
      "Neither is part of the total project budget"
    ],
    ans: 1
  },
  {
    q: "A project has PV = ₦4.0m, EV = ₦3.2m, and AC = ₦3.6m. What are its CPI and SPI?",
    opts: [
      "CPI = 0.89, SPI = 0.80 (over budget and behind schedule)",
      "CPI = 1.13, SPI = 1.25 (under budget and ahead of schedule)",
      "CPI = 0.80, SPI = 0.89 (under budget and behind schedule)",
      "CPI = 1.25, SPI = 0.80 (over budget and ahead of schedule)"
    ],
    ans: 0
  },
  {
    q: "Using BAC = ₦10m and CPI = 0.889 (from EV = 3.2, AC = 3.6), what is the forecast Estimate at Completion (EAC = BAC / CPI)?",
    opts: [
      "₦8.89 million",
      "₦10.00 million",
      "₦11.25 million",
      "₦12.50 million"
    ],
    ans: 2
  },
  {
    q: "When cumulative planned project expenditure is plotted against time, it typically forms an:",
    opts: [
      "Exponential decay curve",
      "S-curve",
      "Inverted U-curve",
      "Straight vertical line"
    ],
    ans: 1
  },
  {
    q: "In project management, quality is best defined as:",
    opts: [
      "Gold-plating a deliverable with extra features",
      "Degree to which deliverables meet requirements and are fit for intended use",
      "Choosing the highest-priced brand available",
      "Eliminating all project documentation"
    ],
    ans: 1
  },
  {
    q: "Two versions of a software product have the same intended use but different feature sets. In project quality terms, this difference is primarily one of:",
    opts: [
      "Grade",
      "Contingency reserve",
      "Schedule float",
      "Resource levelling"
    ],
    ans: 0
  },
  {
    q: "Which quality activity is proactive and process-focused, auditing whether agreed procedures are followed so defects are prevented?",
    opts: [
      "Quality control (QC)",
      "Quality assurance (QA)",
      "Statistical sampling",
      "Variance reporting"
    ],
    ans: 1
  },
  {
    q: "Which sequence represents Deming’s continuous improvement cycle?",
    opts: [
      "Plan–Check–Do–Act",
      "Plan–Do–Check–Act (PDCA)",
      "Do–Plan–Act–Check",
      "Check–Plan–Do–Act"
    ],
    ans: 1
  },
  {
    q: "Which tool is structured like a fish skeleton and used to explore root causes across categories such as people, methods, equipment, materials, software, and environment?",
    opts: [
      "Control chart",
      "Cause-and-effect (fishbone/Ishikawa) diagram",
      "Resource histogram",
      "Gantt chart"
    ],
    ans: 1
  },
  {
    q: "On a control chart with mean x̄ = 320 and standard deviation σ = 15, what are the Upper Control Limit (UCL = x̄ + 3σ) and Lower Control Limit (LCL = x̄ − 3σ)?",
    opts: [
      "UCL = 335, LCL = 305",
      "UCL = 350, LCL = 290",
      "UCL = 365, LCL = 275",
      "UCL = 400, LCL = 240"
    ],
    ans: 2
  },
  {
    q: "Which of the following is an external failure cost?",
    opts: [
      "Training staff on a new template",
      "Weekly process audits",
      "Re-scanning a flawed page caught internally before release",
      "Handling user complaints and reputational damage after handover"
    ],
    ans: 3
  },
  {
    q: "Why does the lecture note emphasise that prevention is cheaper than correction?",
    opts: [
      "Preventing defects avoids costlier rework, delays, and customer/user failures later",
      "Quality planning requires zero budget",
      "External failures always cost less than training",
      "Inspection eliminates the need for standards"
    ],
    ans: 0
  },
  {
    q: "Which of the following is a positive risk (opportunity)?",
    opts: [
      "A key supplier going bankrupt",
      "A cheaper technology becoming available mid-project",
      "Unexpected power outages during scanning",
      "A sudden budget cut"
    ],
    ans: 1
  },
  {
    q: "In qualitative risk analysis on a 5 × 5 matrix, a risk with Probability = 4 and Impact = 4 has a risk score of:",
    opts: [
      "8",
      "12",
      "16",
      "20"
    ],
    ans: 2
  },
  {
    q: "Which technique calculates Expected Monetary Value (EMV = Pi × Ii) and is often used in decision trees or sizing contingency reserves?",
    opts: [
      "Qualitative risk analysis",
      "Quantitative risk analysis",
      "Scope validation",
      "Resource smoothing"
    ],
    ans: 1
  },
  {
    q: "In Worked Example 9.1, a scanner breakdown has a 0.4 probability of costing ₦5.0m without a service contract and ₦0 cost with a 0.6 probability of no failure. What is the EMV of having no contract?",
    opts: [
      "−₦1.0 million",
      "−₦2.0 million",
      "−₦3.0 million",
      "−₦5.0 million"
    ],
    ans: 1
  },
  {
    q: "Changing a project plan to eliminate a threat completely—such as choosing a more reliable supplier or dropping a risky feature—is which threat response?",
    opts: [
      "Mitigate",
      "Transfer",
      "Avoid",
      "Accept"
    ],
    ans: 2
  },
  {
    q: "Buying insurance, using warranties/performance bonds, or signing a fixed-price contract to shift financial impact to a third party is:",
    opts: [
      "Avoidance",
      "Transfer",
      "Exploitation",
      "Passive acceptance"
    ],
    ans: 1
  },
  {
    q: "Installing a backup generator to reduce the impact of power outages is an example of:",
    opts: [
      "Mitigating a threat",
      "Exploiting an opportunity",
      "Passive acceptance",
      "Gold plating"
    ],
    ans: 0
  },
  {
    q: "Setting aside a contingency reserve of time or money for a known risk is called:",
    opts: [
      "Avoidance",
      "Active acceptance",
      "Enhancement",
      "Transfer"
    ],
    ans: 1
  },
  {
    q: "A new risk created as a result of implementing a risk response (such as fuel-supply risk from installing a backup generator) is called a:",
    opts: [
      "Trigger",
      "Secondary risk",
      "Residual risk",
      "Baseline variance"
    ],
    ans: 1
  }
];
