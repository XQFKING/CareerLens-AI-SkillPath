import {extractResume} from './engine.js';
import {SKILLS} from './skills.js';

// Hand-authored fictional text snippets and human-specified labels. A label means
// that the text explicitly describes use, evidence, or active learning of a
// catalog skill. It is NOT proof of proficiency. Merely hoping to learn a skill,
// someone else's requirements/experience, and explicit negation are not labels.
// Clear paraphrases are included even when the current alias rules miss them.
// Out-of-catalog technologies are deliberately omitted from expected labels.
// This is a synthetic diagnostic suite, not a random, independent sample of
// real résumés. Results must not be interpreted as production or ATS accuracy.
const examples = [
  ['Technical skills: Python, SQL, Git.', ['python','sql','git']],
  ['Created a React.js dashboard using HTML5, CSS3 and JavaScript.', ['react','html','css','javascript']],
  ['Implemented REST APIs with FastAPI and Pydantic in Python.', ['rest','fastapi','python']],
  ['Built a Java service using Spring Boot and PostgreSQL.', ['java','spring','sql']],
  ['Developed C++ programs; used vectors, sorting and binary search.', ['cpp','dsa']],
  ['Data preparation in pandas, NumPy and Microsoft Excel.', ['pandas','numpy','excel']],
  ['Experience with Power BI, DAX and Tableau reports.', ['powerbi','tableau']],
  ['Supervised learning: logistic regression using scikit-learn.', ['ml','sklearn']],
  ['Calculated confidence intervals and ran hypothesis testing.', ['statistics']],
  ['Designed a model evaluation report with a confusion matrix and cross-validation.', ['evaluation']],
  ['Text classification with TF-IDF, natural language processing and Python.', ['nlp','python']],
  ['OpenCV image processing and MediaPipe landmark extraction.', ['cv']],
  ['Built and trained neural networks using PyTorch.', ['deeplearning','pytorch']],
  ['Used TensorFlow and Keras for a deep learning coursework project.', ['tensorflow','deeplearning']],
  ['Prompt engineering and retrieval-augmented generation experiments with LLMs.', ['llm','rag']],
  ['Published Node.js services using Express.js and RESTful API endpoints.', ['node','express','rest']],
  ['Skills: TypeScript, React, TS and GitHub.', ['typescript','react','git']],
  ['Used a MongoDB document collection for a NoSQL exercise.', ['mongodb']],
  ['Built ETL pipelines using Python and SQL.', ['etl','python','sql']],
  ['Configured CI/CD with GitHub Actions and unit tests.', ['cicd','testing','git']],
  ['Containerized a local service using Docker and ran it in Linux.', ['docker','linux']],
  ['Created a cloud computing architecture diagram using AWS documentation.', ['cloud']],
  ['Implemented Firebase authentication and Firestore security rules.', ['firebase','security']],
  ['Practiced Scrum and sprint planning during a software development life cycle project.', ['agile']],
  ['Led stakeholder communication and technical writing for teamwork activities.', ['communication','teamwork']],
  ['Created data visualization charts with Matplotlib and seaborn.', ['visualization']],
  ['Practiced data structures and algorithms; learning Java.', ['dsa','java']],
  ['Currently learning Python. Currently studying statistics.', ['python','statistics']],
  ['Basic knowledge of React. Familiar with CSS.', ['react','css']],
  ['No experience with Python. Never used Docker. Experience with SQL.', ['sql']],
  ['Not familiar with Tableau. Studying Excel and Power BI.', ['excel','powerbi']],
  ['No knowledge of JavaScript. Completed a Java course.', ['java']],
  ['Created JavaScript code, not Java code.', ['javascript']],
  ['Wrote a reflective essay about moving from an island to a city.', []],
  ['Worked with nontechnical office filing and event registration.', []],
  ['I am eager to learn Python next semester; no practical experience yet.', []],
  ['I plan to start studying React but have not begun.', []],
  ['Helped a colleague whose project required SQL; my role was only scheduling meetings.', []],
  ['Contributed issue descriptions and change history using version control.', ['git']],
  ['Implemented callable HTTP endpoints with GET and POST.', ['rest']],
  ['Built an extract-transform-load workflow to migrate customer records.', ['etl']],
  ['Created a spreadsheet using pivot tables and formulas in Excel.', ['excel']],
  ['Used a relational database and wrote aggregate SQL queries.', ['sql']],
  ['Plotted distributions and scatterplots using a visualization library.', ['visualization']],
  ['Developed a classifier and evaluated its performance on separate unseen data.', ['ml','evaluation']],
  ['Implemented hash maps, binary search and breadth-first traversal for coursework.', ['dsa']],
  ['Configured automated builds and continuous integration for pull requests.', ['cicd']],
  ['Wrote validation and automated testing with pytest.', ['testing']],
  ['Built a responsive web design prototype with CSS.', ['css']],
  ['Worked with the command line in Bash on a Linux workstation.', ['linux']],
  ['Explained authentication and authorization trade-offs in a secure coding report.', ['security']],
  ['Studied transformer architecture and embeddings for a small vector search exercise.', ['deeplearning','rag']],
  ['Copied notes from a job advert listing Docker, Kubernetes and Java. I did not use these.', []],
  ['Did not use SQL. Instead, I used MongoDB and Python to prepare examples.', ['mongodb','python']],
  ['Hobbies: gardening and creative storytelling. Kotlin and Rust programming projects.', []],
  ['Built a regression model, then reported ROC AUC and confusion matrix results.', ['ml','evaluation']],
  ['Developed a React component; Teamwork and Communication were part of a course.', ['react','teamwork','communication']],
  ['Analyzed network packet routes in a systems coursework project; skills not listed.', []]
];

export const EVALUATION_CASES = Object.freeze(examples.map(([text, expected],i) =>
  Object.freeze({id:'CL-'+String(i+1).padStart(2,'0'),text,expected:Object.freeze(expected)})));

const divide=(n,d)=>d ? n/d : null;
function summary(tp,fp,fn,tn) {
  return {
    tp,fp,fn,tn,
    precision:divide(tp,tp+fp),
    recall:divide(tp,tp+fn),
    f1:divide(2*tp,2*tp+fp+fn),
    accuracy:divide(tp+tn,tp+fp+fn+tn)
  };
}

// Exact-match rate checks every catalog label for each snippet; micro precision,
// recall and F1 pool skill decisions across snippets. Accuracy includes many
// true negatives because each sample has few positive labels, so F1 is more
// informative for this multi-label test. An undefined metric is null, not zero.
export function evaluateSkills(cases=EVALUATION_CASES) {
  const ids=new Set(SKILLS.map(s=>s.id));
  const counts=SKILLS.map(({id,name})=>({id,name,tp:0,fp:0,fn:0,tn:0}));
  const results=[];
  for (const entry of cases) {
    const expected=new Set(entry.expected);
    if ([...expected].some(id=>!ids.has(id))) throw new RangeError('Evaluation label outside skill catalog: '+entry.id);
    const predicted=new Set(Object.keys(extractResume(entry.text)).filter(id=>ids.has(id)));
    const fp=[],fn=[];
    for (const row of counts) {
      const hasExpected=expected.has(row.id),hasPredicted=predicted.has(row.id);
      if (hasExpected&&hasPredicted) row.tp++;
      else if (hasPredicted) {row.fp++;fp.push(row.id);}
      else if (hasExpected) {row.fn++;fn.push(row.id);}
      else row.tn++;
    }
    results.push({id:entry.id,text:entry.text,expected:[...expected],predicted:[...predicted],fp,fn});
  }
  const total=counts.reduce((acc,row)=>({
    tp:acc.tp+row.tp,fp:acc.fp+row.fp,fn:acc.fn+row.fn,tn:acc.tn+row.tn
  }),{tp:0,fp:0,fn:0,tn:0});
  const rows=counts.map(row=>({
    id:row.id,name:row.name,...summary(row.tp,row.fp,row.fn,row.tn),support:row.tp+row.fn
  }));
  return {
    caseCount:results.length,
    labelCount:counts.length,
    ...summary(total.tp,total.fp,total.fn,total.tn),
    rows,cases:results,
    exactMatch:divide(results.filter(x=>!x.fp.length&&!x.fn.length).length,results.length)
  };
}
