const originalQuestions = [
  {
    q: "Which of the following best describes research according to Leedy (1997)?",
    opts: [
      "Mere information gathering from libraries and websites",
      "A systematic process of collecting and analyzing information to increase understanding of a phenomenon",
      "Transformation of facts from one location to another",
      "A catchword used to get information"
    ],
    ans: 1
  },
  {
    q: "According to Heros (1960), research may be broadly described as:",
    opts: [
      "The collection of data from primary sources only",
      "A casual inquiry into everyday life",
      "Any systematic endeavor or striving towards understanding complex situational problems stated in problematic form",
      "The transformation of facts into theories without analysis"
    ],
    ans: 2
  },
  {
    q: "A student spends three days in the library making notes from textbooks and browsing websites for information. Based on Leedy's (1997) classification, this activity is:",
    opts: [
      "Basic research",
      "Applied research",
      "Action research",
      "NOT research"
    ],
    ans: 3
  },
  {
    q: "Which of the following is NOT one of Leedy's (1997) eight distinct characteristics of the research process?",
    opts: [
      "Research originates with a question or problem",
      "Research guarantees immediate practical solutions",
      "Research requires a specific plan of procedure",
      "Research is cyclical or helical"
    ],
    ans: 1
  },
  {
    q: "The characteristic of research that requires the researcher to eliminate personal preferences and suspend personal judgment is called:",
    opts: [
      "Precision",
      "Verifiability",
      "Objectivity",
      "Design"
    ],
    ans: 2
  },
  {
    q: "A researcher uses standardized instruments, selects an appropriate research design, and ensures data dependability. This researcher is primarily trying to achieve:",
    opts: [
      "Verifiability",
      "Precision",
      "Generalization",
      "Objectivity"
    ],
    ans: 3
  },
  {
    q: "In quantitative research, the most precise expression of truth is achieved through:",
    opts: [
      "Words and descriptions",
      "Mathematical equations or statistical findings",
      "Personal narratives",
      "Historical accounts"
    ],
    ans: 1
  },
  {
    q: "Why is the statement \"any research which has no orderly design cannot be replicated for verification\" significant?",
    opts: [
      "It shows that design is optional in research",
      "It proves that qualitative research is inferior",
      "It links systematic design to the verifiability characteristic of research",
      "It demonstrates that replication is unnecessary"
    ],
    ans: 2
  },
  {
    q: "Verifiability in research can be achieved through which two approaches?",
    opts: [
      "Random sampling and hypothesis testing",
      "Library research and internet research",
      "Observation and interviews",
      "Analyzing the same data with alternative tools OR replicating the study on a different sample"
    ],
    ans: 3
  },
  {
    q: "A researcher argues that because his study cannot be replicated, it is still valid as long as the findings are published. How would you evaluate this claim based on the course material?",
    opts: [
      "The claim is correct because publication validates research",
      "The claim is flawed because verifiability through replication or alternative analysis is essential for confirming, revising, or rejecting results",
      "The claim is correct because replication is only for basic research",
      "The claim is flawed because only quantitative research requires replication"
    ],
    ans: 1
  },
  {
    q: "The main purpose of fundamental (basic) research is to:",
    opts: [
      "Solve immediate practical problems",
      "Train students in research methods",
      "Obtain empirical data to formulate, expand, or evaluate a theory",
      "Solve local community problems"
    ],
    ans: 2
  },
  {
    q: "A pharmaceutical company conducts a study to test whether a new drug reduces blood pressure in hypertensive patients. This is an example of:",
    opts: [
      "Basic research",
      "Historical research",
      "Ethnography",
      "Applied research"
    ],
    ans: 3
  },
  {
    q: "Which statement best explains the relationship between basic and applied research?",
    opts: [
      "There is a sharp line of demarcation between them",
      "Basic research is superior to applied research",
      "There is no sharp line of demarcation; applications of theory help solve practical problems, and basic research can depend on applied research findings",
      "Applied research is always conducted after basic research is completed"
    ],
    ans: 2
  },
  {
    q: "Quantitative research is typically used to answer questions about:",
    opts: [
      "The nature of phenomena with the purpose of describing and understanding",
      "Relationships among measured variables with the purpose of explaining, predicting, and controlling phenomena",
      "Historical events through document analysis",
      "Cultural groups in natural settings"
    ],
    ans: 1
  },
  {
    q: "A researcher wants to understand the lived experiences of cancer survivors from their own perspectives. Which approach is most appropriate?",
    opts: [
      "Quantitative research",
      "True-experimental research",
      "Qualitative research",
      "Correlational research"
    ],
    ans: 2
  },
  {
    q: "Which of the following pairs correctly matches the research type with its description?",
    opts: [
      "Action research – A statistical investigation of the relationship between factors",
      "Grounded theory – A survey method to describe incidence and frequency",
      "Phenomenological research – An experimental study based on random assignment",
      "Ethnography – In-depth study of an intact cultural group in a natural setting"
    ],
    ans: 3
  },
  {
    q: "A type of applied research that focuses on finding a solution to a local problem in a local setting is called:",
    opts: [
      "Correlational research",
      "Action research",
      "Ethnography",
      "Historical research"
    ],
    ans: 1
  },
  {
    q: "A researcher observes existing causal-comparative relationships and searches back through data for plausible causal factors without manipulating variables. This describes:",
    opts: [
      "True-experimental research",
      "Quasi-experimental research",
      "Expost facto or evaluation research",
      "Action research"
    ],
    ans: 2
  },
  {
    q: "Which of the following research types would be most appropriate for studying the surface relationship between two factors without probing for causal reasons?",
    opts: [
      "Ethnography",
      "Grounded theory",
      "Correlational research",
      "Phenomenological research"
    ],
    ans: 2
  },
  {
    q: "A researcher wants to derive theory through multiple stages of data collection and interpretation. Which qualitative research type should be used?",
    opts: [
      "Historical research",
      "Case and field study research",
      "Descriptive survey",
      "Grounded theory research"
    ],
    ans: 3
  },
  {
    q: "The three hierarchical purposes of research are:",
    opts: [
      "Training, problem solving, and search for truth",
      "Observation, measurement, and analysis",
      "Basic research, applied research, and action research",
      "Description, explanation, and prediction"
    ],
    ans: 0
  },
  {
    q: "Generalizations in research are drawn primarily on which two bases?",
    opts: [
      "Personal opinions and beliefs",
      "Library research and internet browsing",
      "Repeated observations in various situations and applications of statistical designs where variables are statistically controlled",
      "Interviews and questionnaires"
    ],
    ans: 2
  },
  {
    q: "A researcher claims that his study \"proves\" a theory beyond any doubt. Based on the course material, how would you evaluate this claim?",
    opts: [
      "The claim is valid because research proves theories",
      "The claim is valid because statistical significance guarantees truth",
      "The claim is valid if the study used random sampling",
      "The claim is problematic because research emphasizes testing the hypothesis, not proving it; objectivity requires allowing data and logic to lead to conclusions"
    ],
    ans: 3
  },
  {
    q: "If you were to design a study to investigate the effectiveness of e-banking on customer satisfaction in Nigerian banks, which combination of research types would be most appropriate?",
    opts: [
      "Pure historical research and ethnography",
      "Applied research with a descriptive survey approach",
      "Basic research with phenomenological approach",
      "Action research with grounded theory"
    ],
    ans: 1
  },
  {
    q: "A researcher conducts a study on risk management practices in banks by studying the differences in application of different aspects of risk management. This is an example of research as:",
    opts: [
      "Training",
      "Search for truth",
      "Problem solving",
      "Theory building"
    ],
    ans: 2
  },
  {
    q: "The statement \"significant at 0.05 level\" in research means:",
    opts: [
      "The results are 5% significant",
      "There is a 95% chance of error",
      "The hypothesis is proven",
      "Such an instance will happen in 95% of cases and to that extent the phenomenon is generalizable"
    ],
    ans: 3
  },
  {
    q: "Which of the following sequences correctly represents the scientific approach to research?",
    opts: [
      "Observation → Hypothesis derivation → Problem clarification → Design development → Hypothesis verification → Results refinement",
      "Problem identification → Observation → Hypothesis → Design → Verification → Integration",
      "Hypothesis → Observation → Problem → Design → Verification",
      "Design → Observation → Hypothesis → Problem → Verification"
    ],
    ans: 1
  },
  {
    q: "A student submits a research proposal that lacks a clear statement of the problem. Based on the eight characteristics of research, which characteristic is violated?",
    opts: [
      "Research is cyclical or helical",
      "Research accepts certain critical assumptions",
      "Research requires a clear articulation of a goal",
      "Research requires the collection and interpretation of data"
    ],
    ans: 2
  },
  {
    q: "If a researcher wants to study the behavior of a cultural group in its natural setting over an extended period, the most suitable research type is:",
    opts: [
      "Action research",
      "Correlational research",
      "True-experimental research",
      "Ethnography"
    ],
    ans: 3
  },
  {
    q: "The type of qualitative research that attempts to understand participants' perspectives and views of social realities is called:",
    opts: [
      "Ethnography",
      "Phenomenological research",
      "Grounded theory research",
      "Historical research"
    ],
    ans: 1
  },
  {
    q: "According to the course material, the broad goal of science is to:",
    opts: [
      "Collect as much data as possible",
      "Publish research papers",
      "Understand natural phenomena",
      "Develop new technologies"
    ],
    ans: 2
  },
  {
    q: "To understand natural phenomena, three basic steps are recognized. Which of the following is NOT one of them?",
    opts: [
      "Accurate description",
      "Explaining specified conditions necessary to obtain the phenomenon for easy prediction",
      "Organizing available evidence supporting the phenomenon",
      "Developing new theories without empirical evidence"
    ],
    ans: 3
  },
  {
    q: "The relationship between facts and theories in scientific investigation can best be described as:",
    opts: [
      "Facts are irrelevant to theories",
      "Theories always precede facts",
      "Facts and theories are unrelated concepts",
      "Facts are the building blocks of theories, and theories organize and explain facts"
    ],
    ans: 3
  },
  {
    q: "A hypothesis is best defined as:",
    opts: [
      "A proven fact",
      "A tentative explanation or prediction that can be tested",
      "A final conclusion",
      "A personal opinion"
    ],
    ans: 1
  },
  {
    q: "A researcher observes that students who study regularly perform better in exams and formulates a testable statement about this relationship. This statement is a:",
    opts: [
      "Fact",
      "Theory",
      "Hypothesis",
      "Conclusion"
    ],
    ans: 2
  },
  {
    q: "Which of the following distinguishes a theory from a hypothesis?",
    opts: [
      "A theory is tentative while a hypothesis is proven",
      "A hypothesis is more complex than a theory",
      "There is no difference between them",
      "A theory is a well-substantiated explanation supported by evidence while a hypothesis is a testable prediction"
    ],
    ans: 3
  },
  {
    q: "The purpose of theory in research includes all EXCEPT:",
    opts: [
      "Describing phenomena",
      "Explaining relationships",
      "Predicting outcomes",
      "Guaranteeing absolute certainty"
    ],
    ans: 3
  },
  {
    q: "A researcher claims his theory cannot be tested or falsified. How would you evaluate this claim based on the course material?",
    opts: [
      "The claim is acceptable because theories cannot be tested",
      "The claim is flawed because a key purpose of theory is to generate testable hypotheses and predictions",
      "The claim is valid because theories are abstract",
      "The claim is valid if the theory is complex"
    ],
    ans: 1
  },
  {
    q: "When a researcher develops a theory, which of the following is NOT a recommended step?",
    opts: [
      "Reviewing existing literature",
      "Formulating hypotheses",
      "Ignoring contradictory evidence",
      "Collecting and analyzing data"
    ],
    ans: 2
  },
  {
    q: "The levels of theorizing in research range from:",
    opts: [
      "Simple to complex",
      "Empirical to abstract",
      "Specific to general",
      "All of the above"
    ],
    ans: 3
  },
  {
    q: "At the lowest level of theorizing, research typically involves:",
    opts: [
      "Abstract conceptual frameworks",
      "Grand theoretical systems",
      "Empirical generalizations based on observed data",
      "Meta-theoretical analysis"
    ],
    ans: 2
  },
  {
    q: "A researcher is investigating the relationship between social media usage and academic performance among university students. Which sequence of scientific activities should the researcher follow?",
    opts: [
      "Form hypothesis → Conduct survey → Analyze data → Draw conclusions",
      "Design study → Collect data → Form hypothesis → Analyze → Conclude",
      "Analyze data → Form hypothesis → Observe → Conclude",
      "Observe phenomena → Identify problem → Form hypothesis → Design study → Collect data → Analyze → Verify → Integrate"
    ],
    ans: 3
  },
  {
    q: "A researcher presents a theory that explains all human behavior but cannot be tested. Why is this theory considered problematic in scientific investigation?",
    opts: [
      "It is too simple",
      "It requires too much data",
      "It cannot be verified or falsified, which undermines the scientific process",
      "It is too specific"
    ],
    ans: 2
  },
  {
    q: "Scientific method of thinking is considered useful in problem solving because:",
    opts: [
      "It guarantees immediate solutions",
      "It involves basic steps like problem identification, hypothesis formulation, observation, analysis, and conclusions",
      "It eliminates the need for data",
      "It relies on personal intuition"
    ],
    ans: 1
  },
  {
    q: "A researcher identifies a problem in a community, formulates a hypothesis, collects data, analyzes it, and draws conclusions. This process is an example of:",
    opts: [
      "Casual observation",
      "Information gathering",
      "Personal inquiry",
      "Scientific investigation"
    ],
    ans: 3
  },
  {
    q: "Primary data in research refers to:",
    opts: [
      "Data collected from published sources",
      "Data from the internet only",
      "Data collected firsthand from the original source",
      "Data from government publications"
    ],
    ans: 2
  },
  {
    q: "A researcher conducts a survey by distributing questionnaires to respondents. This is an example of:",
    opts: [
      "Secondary data collection",
      "Primary data collection",
      "Historical research",
      "Observational research"
    ],
    ans: 1
  },
  {
    q: "Which of the following is a major disadvantage of using questionnaires in data collection?",
    opts: [
      "They are expensive to administer",
      "They cannot be used for large samples",
      "They cannot be standardized",
      "Low response rate and inability to clarify ambiguous questions"
    ],
    ans: 3
  },
  {
    q: "A Likert scale is commonly used to measure:",
    opts: [
      "Age of respondents",
      "Attitudes and opinions on a continuum",
      "Income levels",
      "Geographic location"
    ],
    ans: 1
  },
  {
    q: "A researcher wants to study sensitive topics like drug abuse among students. Which data collection method would be most appropriate and why?",
    opts: [
      "Face-to-face interviews because they build rapport and allow clarification",
      "Group interviews because they save time",
      "Self-administered anonymous questionnaires because they provide privacy and reduce social desirability bias",
      "Observation because it is objective"
    ],
    ans: 2
  },
  {
    q: "When a researcher uses existing records from hospitals to study disease patterns, the data collected is:",
    opts: [
      "Primary data",
      "Experimental data",
      "Observational data",
      "Secondary data"
    ],
    ans: 3
  },
  {
    q: "Which of the following best explains why pilot testing of research instruments is important?",
    opts: [
      "It increases the sample size",
      "It helps identify ambiguities, validate the instrument, and improve reliability",
      "It eliminates the need for sampling",
      "It guarantees research success"
    ],
    ans: 1
  },
  {
    q: "The type of validity that refers to the extent to which an instrument measures what it is intended to measure is:",
    opts: [
      "Reliability",
      "Construct validity",
      "Content validity",
      "Criterion validity"
    ],
    ans: 2
  },
  {
    q: "You are designing a study on customer satisfaction in a hotel. Which combination of data collection methods would provide the most comprehensive data?",
    opts: [
      "Observation only",
      "Questionnaires for quantitative data and interviews for qualitative insights",
      "Secondary data only",
      "Experiment only"
    ],
    ans: 1
  },
  {
    q: "A researcher argues that because a questionnaire has high reliability, it must also have high validity. How would you evaluate this claim?",
    opts: [
      "The claim is correct because reliability guarantees validity",
      "The claim is correct for all quantitative research",
      "The claim is flawed because validity is not important",
      "The claim is flawed because a reliable instrument may consistently measure something other than what it intends to measure"
    ],
    ans: 3
  },
  {
    q: "A researcher who wants to collect data from a large, geographically dispersed population with limited budget would most likely use:",
    opts: [
      "Face-to-face interviews",
      "Focus group discussions",
      "Mail or online questionnaires",
      "Participant observation"
    ],
    ans: 2
  },
  {
    q: "The main advantage of using interviews over questionnaires in data collection is:",
    opts: [
      "Interviews are cheaper",
      "Interviews can reach more people",
      "Interviews are more objective",
      "Interviews allow for clarification, probing, and richer responses"
    ],
    ans: 3
  },
  {
    q: "An observation schedule is a:",
    opts: [
      "List of questions for respondents",
      "Structured guide used by observers to record behaviors systematically",
      "Sampling frame",
      "Data analysis technique"
    ],
    ans: 1
  },
  {
    q: "A researcher wants to study the effectiveness of a new teaching method in a school. Which data collection approach would provide the strongest evidence?",
    opts: [
      "Anecdotal reports from teachers",
      "Single observation of one class",
      "Pre-test and post-test with a control group",
      "Informal conversations with students"
    ],
    ans: 2
  },
  {
    q: "When designing a questionnaire, which of the following is most important to ensure?",
    opts: [
      "Questions are long and detailed",
      "All questions are open-ended",
      "The questionnaire is as long as possible",
      "Questions are clear, unambiguous, and free from leading language"
    ],
    ans: 3
  },
  {
    q: "A structured interview is characterized by:",
    opts: [
      "Flexibility in questioning",
      "Predetermined questions asked in a standardized order",
      "No predetermined questions",
      "Group discussion format"
    ],
    ans: 1
  },
  {
    q: "An unstructured interview is most useful when:",
    opts: [
      "The researcher wants to test specific hypotheses",
      "Large samples are required",
      "The researcher wants to explore a topic in depth and allow respondents to express themselves freely",
      "Statistical analysis is the primary goal"
    ],
    ans: 2
  },
  {
    q: "Participant observation involves:",
    opts: [
      "Observing from a distance without interacting",
      "Using questionnaires to collect data",
      "Conducting experiments in a laboratory",
      "The researcher becoming part of the group being studied"
    ],
    ans: 3
  },
  {
    q: "Non-participant observation is advantageous because:",
    opts: [
      "It allows deep immersion in the group",
      "It reduces observer bias and allows objective recording of behavior",
      "It is always cheaper than participant observation",
      "It eliminates the need for ethics approval"
    ],
    ans: 1
  },
  {
    q: "A major disadvantage of observation as a data collection method is:",
    opts: [
      "It cannot capture nonverbal behavior",
      "It cannot be used in natural settings",
      "It is time-consuming and observers may introduce bias",
      "It requires no training"
    ],
    ans: 2
  },
  {
    q: "A researcher wants to study classroom interactions without influencing the participants. The most appropriate method is:",
    opts: [
      "Participant observation",
      "Focus group interview",
      "Questionnaire survey",
      "Non-participant observation"
    ],
    ans: 3
  },
  {
    q: "The main advantage of a focus group discussion is:",
    opts: [
      "It allows collection of data from many people at once and generates group interaction insights",
      "It guarantees honest responses",
      "It eliminates groupthink",
      "It is always representative of the population"
    ],
    ans: 0
  },
  {
    q: "A researcher conducting interviews should avoid:",
    opts: [
      "Establishing rapport with respondents",
      "Asking leading questions that suggest desired answers",
      "Using probes to clarify responses",
      "Recording responses accurately"
    ],
    ans: 1
  },
  {
    q: "Which of the following is a key ethical consideration in observational research?",
    opts: [
      "Maximizing sample size",
      "Using multiple observers",
      "Obtaining informed consent and ensuring privacy of participants",
      "Recording data in real-time"
    ],
    ans: 2
  },
  {
    q: "A researcher observes that employees work slower when being watched. This phenomenon is known as:",
    opts: [
      "Observer bias",
      "Placebo effect",
      "Selection bias",
      "Hawthorne effect"
    ],
    ans: 3
  },
  {
    q: "A research problem is best defined as:",
    opts: [
      "A statement of the researcher's personal opinion",
      "A clear expression of a gap in knowledge or a puzzling situation that requires investigation",
      "A hypothesis that has been tested",
      "A summary of research findings"
    ],
    ans: 1
  },
  {
    q: "Which of the following is the first step in problem identification?",
    opts: [
      "Formulating a hypothesis",
      "Collecting data",
      "Recognizing that a problem exists",
      "Analyzing results"
    ],
    ans: 2
  },
  {
    q: "A good research problem should be:",
    opts: [
      "Vague and broad",
      "Based solely on personal interest without regard to feasibility",
      "Impossible to investigate",
      "Specific, researchable, and feasible"
    ],
    ans: 3
  },
  {
    q: "The statement \"The problem of this study is to determine the relationship between study habits and academic performance\" is an example of:",
    opts: [
      "A research hypothesis",
      "A research problem statement",
      "A research conclusion",
      "A literature review"
    ],
    ans: 1
  },
  {
    q: "When evaluating the feasibility of a research problem, a researcher should consider:",
    opts: [
      "Personal interest only",
      "The popularity of the topic",
      "Availability of resources, time constraints, and ethical considerations",
      "Whether the results will be published"
    ],
    ans: 2
  },
  {
    q: "Which of the following is NOT a criterion for a good research problem?",
    opts: [
      "It should be researchable",
      "It should be original and contribute to knowledge",
      "It should be solvable within available resources",
      "It should be so broad that it covers all aspects of a field"
    ],
    ans: 3
  },
  {
    q: "The significance of a research problem refers to:",
    opts: [
      "The number of pages in the research report",
      "The statistical significance level",
      "The sample size",
      "The potential contribution of the study to knowledge, practice, or policy"
    ],
    ans: 3
  },
  {
    q: "A researcher identifies that there is limited research on the use of mobile banking among rural dwellers in Nigeria. This represents:",
    opts: [
      "A research hypothesis",
      "A research gap that can justify a research problem",
      "A research conclusion",
      "A sampling technique"
    ],
    ans: 1
  },
  {
    q: "The scope of a research problem refers to:",
    opts: [
      "The theoretical framework",
      "The statistical analysis plan",
      "The boundaries and extent of the study in terms of variables, population, and context",
      "The data collection method"
    ],
    ans: 2
  },
  {
    q: "A researcher who formulates a problem that cannot be investigated within the available time and resources has violated the criterion of:",
    opts: [
      "Originality",
      "Feasibility",
      "Relevance",
      "Clarity"
    ],
    ans: 1
  },
  {
    q: "The research agenda typically begins with:",
    opts: [
      "Data analysis",
      "Writing the conclusion",
      "Sampling",
      "Identifying a research problem"
    ],
    ans: 3
  },
  {
    q: "The literature review in the research process serves to:",
    opts: [
      "Replace the need for data collection",
      "Situate the study within existing knowledge, identify gaps, and refine the research problem",
      "Prove the researcher's opinion",
      "Eliminate the need for hypothesis"
    ],
    ans: 1
  },
  {
    q: "A research proposal should contain all of the following EXCEPT:",
    opts: [
      "Statement of the problem",
      "Literature review",
      "Final research findings",
      "Methodology"
    ],
    ans: 2
  },
  {
    q: "The step following the formulation of the research problem in the research agenda is usually:",
    opts: [
      "Data analysis",
      "Conclusion",
      "Review of related literature",
      "Reporting"
    ],
    ans: 2
  },
  {
    q: "The research design is developed primarily to:",
    opts: [
      "Impress the supervisor",
      "Provide a clear plan for how the research will be conducted, including data collection and analysis procedures",
      "Replace the need for a hypothesis",
      "Summarize findings"
    ],
    ans: 1
  },
  {
    q: "When formulating research objectives, they should be:",
    opts: [
      "Vague and general",
      "Limited to one word",
      "Written as questions only",
      "Specific, measurable, achievable, relevant, and time-bound (SMART)"
    ],
    ans: 3
  },
  {
    q: "A research hypothesis should:",
    opts: [
      "Be untestable",
      "State a clear, testable relationship or prediction between variables",
      "Contain personal opinions",
      "Be formulated after data collection"
    ],
    ans: 1
  },
  {
    q: "The main purpose of the methodology section in a research proposal is to:",
    opts: [
      "Present findings",
      "Review literature",
      "Describe the research design, population, sample, instruments, and data analysis procedures",
      "Discuss implications"
    ],
    ans: 2
  },
  {
    q: "Which of the following comes last in the research agenda?",
    opts: [
      "Problem identification",
      "Hypothesis formulation",
      "Data collection and analysis",
      "Reporting and dissemination"
    ],
    ans: 3
  },
  {
    q: "A researcher who skips the literature review and proceeds directly to data collection is likely to:",
    opts: [
      "Save time and produce better research",
      "Miss the opportunity to learn from existing studies and may duplicate existing work",
      "Guarantee originality",
      "Improve validity"
    ],
    ans: 1
  },
  {
    q: "Research methods can be classified according to:",
    opts: [
      "Purpose only",
      "Sample size only",
      "Purpose, methodology, and specific techniques",
      "Location only"
    ],
    ans: 2
  },
  {
    q: "The two broad classifications of research according to Creswell (1994) are:",
    opts: [
      "Basic and applied",
      "Quantitative and qualitative",
      "Historical and experimental",
      "Descriptive and inferential"
    ],
    ans: 1
  },
  {
    q: "Qualitative research is sometimes referred to as all of the following EXCEPT:",
    opts: [
      "Interpretative",
      "Naturalistic",
      "Constructivist",
      "Positivist"
    ],
    ans: 3
  },
  {
    q: "Quantitative research is sometimes referred to as all of the following EXCEPT:",
    opts: [
      "Traditional",
      "Positivist",
      "Constructivist",
      "Experimental"
    ],
    ans: 2
  },
  {
    q: "A researcher who uses numerical data and statistical analysis to examine relationships between variables is conducting:",
    opts: [
      "Qualitative research",
      "Historical research",
      "Ethnography",
      "Quantitative research"
    ],
    ans: 3
  },
  {
    q: "Which research method involves the in-depth study of a single individual, group, or event to explore underlying principles?",
    opts: [
      "Survey research",
      "Case study research",
      "Correlational research",
      "Experimental research"
    ],
    ans: 1
  },
  {
    q: "Experimental research is characterized by:",
    opts: [
      "Random assignment of subjects to groups and administration of treatments to assess effects",
      "Collection of historical documents",
      "Observation of cultural groups",
      "Analysis of existing data only"
    ],
    ans: 0
  },
  {
    q: "Quasi-experimental research differs from true experimental research in that it:",
    opts: [
      "Uses larger samples",
      "Collects only qualitative data",
      "Does not use random assignment and control",
      "Is always conducted in the laboratory"
    ],
    ans: 2
  },
  {
    q: "In a descriptive survey, the researcher:",
    opts: [
      "Manipulates variables to test cause and effect",
      "Conducts in-depth analysis of a single case",
      "Studies historical documents",
      "Describes the incidence, frequency, and distribution of characteristics in a population"
    ],
    ans: 3
  },
  {
    q: "The main purpose of correlational research is to:",
    opts: [
      "Establish cause and effect",
      "Determine the relationship between two or more variables without probing for causation",
      "Describe cultural groups",
      "Analyze historical events"
    ],
    ans: 1
  },
  {
    q: "Philosophical research primarily relies on:",
    opts: [
      "Statistical analysis of numerical data",
      "Random sampling and surveys",
      "Logical reasoning, argumentation, and conceptual analysis",
      "Laboratory experiments"
    ],
    ans: 2
  },
  {
    q: "Historical research attempts to:",
    opts: [
      "Predict future events through experiments",
      "Manipulate variables in natural settings",
      "Conduct surveys on current issues",
      "Solve problems arising from historical contexts through gathering and examining relevant data"
    ],
    ans: 3
  },
  {
    q: "A major source of data in historical research is:",
    opts: [
      "Questionnaires administered to respondents",
      "Primary documents, records, and artifacts from the past",
      "Laboratory measurements",
      "Focus group discussions"
    ],
    ans: 1
  },
  {
    q: "The main challenge of historical research is:",
    opts: [
      "Too much available data",
      "Excessive participant cooperation",
      "Difficulty in verifying the authenticity and reliability of historical sources",
      "Lack of research questions"
    ],
    ans: 2
  },
  {
    q: "Philosophical research is concerned with:",
    opts: [
      "Collecting numerical data",
      "Conducting experiments",
      "Surveying populations",
      "Examining fundamental questions about knowledge, reality, and values through rational inquiry"
    ],
    ans: 3
  },
  {
    q: "When evaluating a historical source, the researcher should consider:",
    opts: [
      "The source's popularity only",
      "Authenticity, credibility, and potential bias of the source",
      "The length of the document",
      "The color of the paper"
    ],
    ans: 1
  },
  {
    q: "The purpose of philosophical research in education is to:",
    opts: [
      "Measure student performance numerically",
      "Predict student enrollment numbers",
      "Clarify concepts, examine assumptions, and develop coherent frameworks for understanding educational practice",
      "Conduct experiments on teaching methods"
    ],
    ans: 2
  },
  {
    q: "Which of the following best distinguishes historical research from experimental research?",
    opts: [
      "Historical research manipulates variables while experimental research does not",
      "Both are identical in method",
      "Historical research uses only quantitative data",
      "Historical research studies past events without manipulation while experimental research involves manipulation and control of variables"
    ],
    ans: 3
  },
  {
    q: "Naturalistic inquiry is characterized by:",
    opts: [
      "Conducting research in controlled laboratory settings",
      "Studying phenomena in their natural settings without manipulation",
      "Using only numerical data",
      "Random assignment to treatment groups"
    ],
    ans: 1
  },
  {
    q: "A case study is best suited for:",
    opts: [
      "Large-scale population surveys",
      "Testing hypotheses in controlled settings",
      "In-depth exploration of a bounded system such as an individual, group, or event",
      "Historical document analysis"
    ],
    ans: 2
  },
  {
    q: "The main advantage of a case study is:",
    opts: [
      "Generalizability to the entire population",
      "Low cost and quick results",
      "Statistical precision",
      "Rich, detailed, and contextualized understanding of the case"
    ],
    ans: 3
  },
  {
    q: "A major limitation of case study research is:",
    opts: [
      "It provides too much detail",
      "Findings may not be generalizable to other settings or populations",
      "It requires too many participants",
      "It cannot use multiple data sources"
    ],
    ans: 1
  },
  {
    q: "Naturalistic inquiry typically uses which of the following data collection methods?",
    opts: [
      "Only questionnaires",
      "Laboratory experiments",
      "Observation, interviews, and document analysis in natural settings",
      "Standardized tests"
    ],
    ans: 2
  },
  {
    q: "In naturalistic inquiry, the researcher is considered:",
    opts: [
      "Completely detached and objective",
      "Unnecessary for data collection",
      "Only a data analyst",
      "The primary instrument of data collection and interpretation"
    ],
    ans: 3
  },
  {
    q: "When a case study uses multiple sources of evidence (interviews, observations, documents), this is done to:",
    opts: [
      "Complicate the research",
      "Enhance the credibility and validity of findings through triangulation",
      "Save time",
      "Increase sample size"
    ],
    ans: 1
  },
  {
    q: "The boundaries of a case in case study research refer to:",
    opts: [
      "The geographic location only",
      "The statistical software used",
      "The time period, setting, and participants that define what is included in the case",
      "The research budget"
    ],
    ans: 2
  },
  {
    q: "Descriptive research is primarily concerned with:",
    opts: [
      "Establishing cause-and-effect relationships",
      "Manipulating variables",
      "Testing hypotheses about causation",
      "Describing the characteristics of a population or phenomenon"
    ],
    ans: 3
  },
  {
    q: "A descriptive survey typically collects data on:",
    opts: [
      "The causes of a phenomenon",
      "Incidence, frequency, and distribution of characteristics",
      "Historical events",
      "Cultural patterns"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of descriptive research?",
    opts: [
      "A study testing whether a new drug cures a disease",
      "A study analyzing the causes of the Nigerian Civil War",
      "A survey describing the demographic characteristics of university students",
      "An experiment on the effect of temperature on plant growth"
    ],
    ans: 2
  },
  {
    q: "The main limitation of descriptive research is that:",
    opts: [
      "It provides too much detail",
      "It requires laboratory equipment",
      "It cannot use questionnaires",
      "It cannot explain why the phenomenon occurs, only describe what is occurring"
    ],
    ans: 3
  },
  {
    q: "In descriptive research, the researcher typically:",
    opts: [
      "Manipulates the independent variable",
      "Does not manipulate variables but observes and describes them as they are",
      "Uses random assignment to groups",
      "Conducts clinical trials"
    ],
    ans: 1
  },
  {
    q: "A cross-sectional descriptive survey:",
    opts: [
      "Follows the same respondents over a long period",
      "Manipulates variables",
      "Collects data from a population at a single point in time",
      "Uses only qualitative methods"
    ],
    ans: 2
  },
  {
    q: "A longitudinal descriptive survey:",
    opts: [
      "Collects data at one point in time",
      "Uses only secondary data",
      "Involves laboratory experiments",
      "Follows the same respondents over an extended period"
    ],
    ans: 3
  },
  {
    q: "The key feature of experimental research is:",
    opts: [
      "Observation without manipulation",
      "Manipulation of the independent variable and control of extraneous variables",
      "Use of historical documents",
      "Descriptive analysis only"
    ],
    ans: 1
  },
  {
    q: "In an experiment, the group that receives the treatment is called the:",
    opts: [
      "Control group",
      "Sample group",
      "Experimental or treatment group",
      "Population group"
    ],
    ans: 2
  },
  {
    q: "The group that does not receive the treatment in an experiment is called the:",
    opts: [
      "Experimental group",
      "Treatment group",
      "Sample group",
      "Control group"
    ],
    ans: 3
  },
  {
    q: "Action research is characterized by:",
    opts: [
      "Large-scale generalizable findings",
      "A focus on solving local problems in local settings through cycles of planning, action, observation, and reflection",
      "Historical document analysis",
      "Laboratory experiments"
    ],
    ans: 1
  },
  {
    q: "The primary goal of action research is to:",
    opts: [
      "Develop grand theories",
      "Publish in academic journals",
      "Improve practice and solve immediate practical problems",
      "Test hypotheses in controlled settings"
    ],
    ans: 2
  },
  {
    q: "Random assignment in experimental research helps to:",
    opts: [
      "Increase sample size",
      "Eliminate the need for a control group",
      "Guarantee significant results",
      "Ensure equivalence of groups and control for confounding variables"
    ],
    ans: 3
  },
  {
    q: "A researcher conducts a study to improve reading comprehension among primary school pupils in her school by implementing a new teaching strategy and observing its effects. This is an example of:",
    opts: [
      "Basic research",
      "Action research",
      "Historical research",
      "Ethnography"
    ],
    ans: 1
  },
  {
    q: "The population in research refers to:",
    opts: [
      "The sample selected for study",
      "The research instrument",
      "The entire set of individuals or objects to which the researcher wants to generalize findings",
      "The data analysis technique"
    ],
    ans: 2
  },
  {
    q: "A sample is:",
    opts: [
      "The entire population",
      "A subset of the population selected for study",
      "A research instrument",
      "A data collection method"
    ],
    ans: 1
  },
  {
    q: "Random sampling ensures that:",
    opts: [
      "Only willing participants are selected",
      "The sample is always representative",
      "The research is always valid",
      "Every member of the population has an equal chance of being selected"
    ],
    ans: 3
  },
  {
    q: "Stratified sampling involves:",
    opts: [
      "Selecting participants based on convenience",
      "Dividing the population into subgroups (strata) and randomly sampling from each",
      "Selecting every nth person on a list",
      "Selecting only experts"
    ],
    ans: 1
  },
  {
    q: "A researcher selects every 10th name from a list of employees. This is an example of:",
    opts: [
      "Simple random sampling",
      "Stratified sampling",
      "Systematic sampling",
      "Convenience sampling"
    ],
    ans: 2
  },
  {
    q: "Convenience sampling is a type of:",
    opts: [
      "Probability sampling",
      "Stratified sampling",
      "Random sampling",
      "Non-probability sampling"
    ],
    ans: 3
  },
  {
    q: "The main advantage of probability sampling over non-probability sampling is:",
    opts: [
      "It is cheaper",
      "It allows generalization to the population and reduces selection bias",
      "It requires smaller samples",
      "It eliminates the need for a sampling frame"
    ],
    ans: 1
  },
  {
    q: "A researcher who studies the entire population rather than a subset is conducting a:",
    opts: [
      "Sample survey",
      "Census",
      "Case study",
      "Experiment"
    ],
    ans: 1
  },
  {
    q: "The sampling frame is:",
    opts: [
      "The sample selected",
      "The research instrument",
      "A list of all elements in the population from which the sample is drawn",
      "The data analysis plan"
    ],
    ans: 2
  },
  {
    q: "Snowball sampling is most useful when:",
    opts: [
      "The population is large and easily accessible",
      "The population is hidden or hard to reach, and participants refer others",
      "Random selection is required",
      "Stratification is needed"
    ],
    ans: 1
  }
];
