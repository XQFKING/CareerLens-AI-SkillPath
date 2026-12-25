// Free-to-read, manually curated resources. No affiliate links, external requests
// or paid course enrollment. Materials may link to optional paid products or certificates.
const resource=(title,url,provider,kind='Tutorial')=>({title,url,provider,kind});

export const resourcesById={
  python:[
    resource('CS50: Introduction to Programming with Python','https://cs50.harvard.edu/python/','Harvard University','Free course'),
    resource('The Python Tutorial','https://docs.python.org/3/tutorial/','Python Software Foundation','Official tutorial')
  ],
  javascript:[
    resource('Dynamic scripting with JavaScript','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting','MDN','Free course'),
    resource('JavaScript Guide','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide','MDN','Reference')
  ],
  typescript:[resource('TypeScript Handbook','https://www.typescriptlang.org/docs/handbook/intro.html','TypeScript','Official handbook')],
  java:[resource('Java learning tutorials','https://dev.java/learn/','Dev.java','Official tutorial')],
  cpp:[
    resource('Modern C++ overview','https://learn.microsoft.com/en-us/cpp/cpp/welcome-back-to-cpp-modern-cpp','Microsoft Learn','Official guide'),
    resource('C++ Language Reference','https://learn.microsoft.com/en-us/cpp/cpp/cpp-language-reference','Microsoft Learn','Reference')
  ],
  dsa:[resource('Introduction to Algorithms','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/','MIT OpenCourseWare','Free course')],
  html:[resource('Structuring content with HTML','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content','MDN','Free course')],
  css:[resource('CSS styling basics','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics','MDN','Free course')],
  react:[
    resource('React Quick Start','https://react.dev/learn','React','Official tutorial'),
    resource('Build a tic-tac-toe game in React','https://react.dev/learn/tutorial-tic-tac-toe','React','Guided project')
  ],
  node:[resource('Introduction to Node.js','https://nodejs.org/learn/getting-started/introduction-to-nodejs','Node.js','Official tutorial')],
  express:[resource('Getting started with Express','https://expressjs.com/en/starter/installing/','Express','Official tutorial')],
  rest:[
    resource('Overview of HTTP','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview','MDN','Reference'),
    resource('RESTful web API design practices','https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design','Microsoft Learn','Official guide')
  ],
  fastapi:[resource('FastAPI User Guide','https://fastapi.tiangolo.com/tutorial/','FastAPI','Official tutorial')],
  spring:[resource('Build a RESTful Web Service','https://spring.io/guides/gs/rest-service/','Spring','Guided project')],
  sql:[resource('The SQL language tutorial','https://www.postgresql.org/docs/current/tutorial-sql.html','PostgreSQL','Official tutorial')],
  mongodb:[resource('Getting started with MongoDB','https://www.mongodb.com/docs/manual/tutorial/getting-started/','MongoDB','Official tutorial')],
  excel:[
    resource('Excel help and learning','https://support.microsoft.com/en-us/excel/','Microsoft Support','Official guide'),
    resource('Create a PivotTable','https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data','Microsoft Support','Official tutorial')
  ],
  pandas:[resource('Getting started tutorials','https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html','pandas','Official tutorial')],
  numpy:[resource('NumPy for absolute beginners','https://numpy.org/doc/stable/user/absolute_beginners.html','NumPy','Official tutorial')],
  statistics:[resource('Introductory Statistics 2e','https://openstax.org/books/introductory-statistics-2e/pages/1-introduction','OpenStax / Rice University','Free textbook')],
  visualization:[resource('Matplotlib quick start','https://matplotlib.org/stable/users/explain/quick_start.html','Matplotlib','Official tutorial')],
  powerbi:[resource('Get started building with Power BI','https://learn.microsoft.com/en-us/training/modules/get-started-with-power-bi/','Microsoft Learn','Free course')],
  tableau:[
    resource('Get started with Tableau Desktop','https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-home.htm','Tableau','Official tutorial'),
    resource('Tableau Public (free practice option)','https://www.tableau.com/products/public','Tableau','Free tool')
  ],
  etl:[resource('Extract, transform, load (ETL)','https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl','Microsoft Learn','Official guide')],
  ml:[resource('Machine Learning Crash Course','https://developers.google.com/machine-learning/crash-course','Google for Developers','Free course')],
  sklearn:[resource('Getting started with scikit-learn','https://scikit-learn.org/stable/getting_started.html','scikit-learn','Official tutorial')],
  evaluation:[
    resource('Metrics and scoring','https://scikit-learn.org/stable/modules/model_evaluation.html','scikit-learn','Reference'),
    resource('Accuracy, recall and precision','https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall','Google for Developers','Free lesson')
  ],
  deeplearning:[resource('Neural networks','https://developers.google.com/machine-learning/crash-course/neural-networks','Google for Developers','Free lesson')],
  pytorch:[resource('Learn the basics','https://docs.pytorch.org/tutorials/beginner/basics/intro.html','PyTorch','Official tutorial')],
  tensorflow:[resource('TensorFlow tutorials','https://www.tensorflow.org/tutorials','TensorFlow','Official tutorial')],
  nlp:[
    resource('Text feature extraction with scikit-learn','https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction','scikit-learn','Reference'),
    resource('spaCy 101','https://spacy.io/usage/spacy-101','spaCy','Official tutorial')
  ],
  cv:[
    resource('OpenCV tutorials','https://docs.opencv.org/4.x/d9/df8/tutorial_root.html','OpenCV','Official tutorial'),
    resource('MediaPipe Hand Landmarker','https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker','Google for Developers','Official guide')
  ],
  llm:[resource('Introduction to Large Language Models','https://developers.google.com/machine-learning/crash-course/llm','Google for Developers','Free lesson')],
  rag:[resource('Retrieval-augmented generation overview','https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview','Microsoft Learn','Official guide')],
  git:[
    resource('Pro Git book','https://git-scm.com/book/en/v2','Git','Free textbook'),
    resource('GitHub Hello World','https://docs.github.com/en/get-started/using-github/hello-world','GitHub Docs','Guided project')
  ],
  testing:[resource('Python unittest framework','https://docs.python.org/3/library/unittest.html','Python Software Foundation','Reference')],
  docker:[resource('Get started with Docker containers','https://docs.docker.com/learn/paths/get-started-with-docker-containers/','Docker','Free course')],
  cloud:[resource('Describe cloud concepts','https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/','Microsoft Learn','Free course')],
  linux:[resource('The Linux command line for beginners','https://ubuntu.com/tutorials/command-line-for-beginners','Ubuntu','Official tutorial')],
  cicd:[resource('Quickstart for GitHub Actions','https://docs.github.com/en/actions/get-started/quickstart','GitHub Docs','Official tutorial')],
  firebase:[resource('Get started with Firestore Security Rules','https://firebase.google.com/docs/firestore/security/get-started','Firebase','Official tutorial')],
  security:[resource('Authentication Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html','OWASP','Reference')],
  agile:[resource('The Scrum Guide','https://scrumguides.org/scrum-guide.html','Scrum Guides','Official guide')],
  communication:[resource('Technical Writing courses','https://developers.google.com/tech-writing','Google for Developers','Free course')],
  teamwork:[resource('Team Playbook','https://www.atlassian.com/team-playbook','Atlassian','Free guide')]
};

export function getResources(id){
  return Object.hasOwn(resourcesById,id)?resourcesById[id]:[];
}
