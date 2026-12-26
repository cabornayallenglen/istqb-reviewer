// Auto-generated bundle of official ISTQB CTFL v4.0 / v4.0.1 sample exams (Sets A-D)
window.ISTQB_EXAMS = [
  {
    "setId": "A",
    "title": "Sample Exam Set A",
    "version": "1.7",
    "releaseDate": "April 1, 2025",
    "syllabusVersion": "4.0.1",
    "source": "ISTQB® Certified Tester Foundation Level (CTFL) v4.0 Sample Exam Set A v1.7",
    "questions": [
      {
        "id": "A-1",
        "number": "1",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.1.1",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following statements describe a valid test objective?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "To prove that there are no unfixed defects in the system under test"
          },
          {
            "key": "b",
            "text": "To prove that there will be no failures after the implementation of the system into production"
          },
          {
            "key": "c",
            "text": "To reduce the risk level of the test object and to build confidence in the quality level"
          },
          {
            "key": "d",
            "text": "To verify that there are no untested combinations of inputs"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. It is impossible to prove that there are no defects anymore in the system under test. See testing principle 1\nb) Is not correct. See testing principle 7\nc) Is correct. Testing finds defects and failures which reduces the level of risk and at the same time gives more confidence in the quality level of the test object\nd) Is not correct. It is impossible to test all combinations of inputs (see testing principle 2)",
        "rationaleImage": null
      },
      {
        "id": "A-2",
        "number": "2",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.2.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following options shows an example of test activities that contribute to success?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Having testers involved during various software development lifecycle (SDLC) activities will help to detect defects in work products"
          },
          {
            "key": "b",
            "text": "Testers try not to disturb the developers while coding, so that the developers write better code"
          },
          {
            "key": "c",
            "text": "Testers collaborating with end users help to improve the quality of defect reports during component integration and system testing"
          },
          {
            "key": "d",
            "text": "Certified testers will design much better test cases than non-certified testers"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. It is important that testers are involved from the beginning of the software development lifecycle (SDLC). It will increase understanding of design decisions and will detect defects early.\nb) Is not correct. Both developers and testers will have more understanding of each other's work products and how to test the code\nc) Is not correct. End users will not help the testers in increasing the quality of defect reports; also, users usually do not participate in low-level testing levels like integration testing\nd) Is not correct. Being certified does not automatically mean that the tester will be better in test design",
        "rationaleImage": null
      },
      {
        "id": "A-3",
        "number": "3",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.3.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You have been assigned as a tester to a team producing a new system incrementally. You have noticed that no changes have been made to the existing regression test cases for several iterations and no new regression defects were identified. Your manager is happy, but you are not. Which testing principle explains your skepticism?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Tests wear out"
          },
          {
            "key": "b",
            "text": "Absence-of-defects fallacy"
          },
          {
            "key": "c",
            "text": "Defects cluster together"
          },
          {
            "key": "d",
            "text": "Exhaustive testing is impossible"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. This principle means that if the same tests are repeated over and over again, eventually these tests no longer find any new defects. This is probably why the tests all passed in this release as well\nb) Is not correct. This principle says about the mistaken belief that just finding and fixing a large number of defects will ensure the success of a system\nc) Is not correct. This principle says that a small number of components usually contain most of the defects\nd) Is not correct. This principle states that testing all combinations of inputs and preconditions is not feasible",
        "rationaleImage": null
      },
      {
        "id": "A-4",
        "number": "4",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You work in a team that develops a mobile application for food ordering. In the current iteration the team decided to implement the payment functionality.\n\nWhich of the following activities is a part of test analysis?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Estimating that testing the integration with the payment service will take 8 person-days"
          },
          {
            "key": "b",
            "text": "Deciding that the team should test if it is possible to properly share payment between many users"
          },
          {
            "key": "c",
            "text": "Using boundary value analysis (BVA) to derive the test data for the test cases that check the correct payment processing for the minimum allowed amount to be paid"
          },
          {
            "key": "d",
            "text": "Analyzing the discrepancy between the actual result and expected result after executing a test case that checks the process of payment with a credit card, and reporting a defect"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Estimating the test effort is part of test planning\nb) Is correct. This is an example of defining test conditions which is a part of test analysis\nc) Is not correct. Using test techniques to derive coverage items is a part of test design\nd) Is not correct. Reporting defects found during dynamic testing is a part of test execution",
        "rationaleImage": null
      },
      {
        "id": "A-5",
        "number": "5",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.2",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following factors have a SIGNIFICANT influence on the test approach?\n\ni. The SDLC\nii. The number of defects detected in previous projects\niii. The identified product risks\niv. New regulatory requirements forcing formal white-box testing\nv. The test environment setup",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, ii have significant influence"
          },
          {
            "key": "b",
            "text": "i, iii, iv have significant influence"
          },
          {
            "key": "c",
            "text": "ii, iv, v have significant influence"
          },
          {
            "key": "d",
            "text": "iii, v have significant influence"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "i. Is true. The SDLC has an influence on the test approach\nii. Is false. The number of defects detected in previous projects may have some influence, but this is not as significant as i, iii and iv\niii. Is true. The identified product risks are one of the most important factors influencing the test approach\niv. Is true. Regulatory requirements are important factors influencing the test approach\nv. Is false. The test environment has no significant influence on the test approach\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-6",
        "number": "6",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.5",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which TWO of the following tasks belong MAINLY to a testing role?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Configure test environments"
          },
          {
            "key": "b",
            "text": "Maintain the product backlog"
          },
          {
            "key": "c",
            "text": "Design solutions to new requirements"
          },
          {
            "key": "d",
            "text": "Create the test plan"
          },
          {
            "key": "e",
            "text": "Analyze the test basis"
          }
        ],
        "correctAnswers": [
          "a",
          "e"
        ],
        "rationale": "a) Is correct. This is done by the testers\nb) Is not correct. The product backlog is built and maintained by the product owner\nc) Is not correct. This is done by the development team\nd) Is not correct. This is a managerial role\ne) Is correct. This is done by the testers since its technical task done as part of a test analysis.",
        "rationaleImage": null
      },
      {
        "id": "A-7",
        "number": "7",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following skills (i-v) are the MOST important skills of a tester?\n\ni. Having domain knowledge\nii. Creating a product vision\niii. Being a good team player\niv. Planning and organizing the work of the team\nv. Critical thinking",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "ii and iv are important"
          },
          {
            "key": "b",
            "text": "i, iii and v are important"
          },
          {
            "key": "c",
            "text": "i, ii and v are important"
          },
          {
            "key": "d",
            "text": "iii and iv are important"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "i. Is true. Having domain knowledge is an important tester skill\nii. Is false. This is a task of the business analyst together with the business representative\niii. Is true. Being a good team player is an important skill\niv. Is false. Planning and organizing the work of the team is a task of the test manager or, mostly in an Agile software development project, the whole team and not just the tester\nv. Is true. Critical thinking is one of the most important skills of testers\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-8",
        "number": "8",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "How is the whole team approach present in the interactions between testers and business representatives?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Business representatives decide on test automation approaches"
          },
          {
            "key": "b",
            "text": "Testers help business representatives to define a test strategy"
          },
          {
            "key": "c",
            "text": "Business representatives are not part of the whole team approach"
          },
          {
            "key": "d",
            "text": "Testers help business representatives to create suitable acceptance tests"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The test automation approach is defined by testers with the help of developers and business representatives\nb) Is not correct. The test strategy is decided in collaboration with the developers\nc) Is not correct. Testers, developers, and business representatives are part of the whole team approach\nd) Is correct. Testers will work closely with business representatives to ensure that the desired quality levels are achieved. This includes supporting and collaborating with them to help them create suitable acceptance tests",
        "rationaleImage": null
      },
      {
        "id": "A-9",
        "number": "9",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.2",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Consider the following rule: “for every SDLC activity there is a corresponding test activity”. In which SDLC models does this rule hold?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Only in sequential development models"
          },
          {
            "key": "b",
            "text": "Only in iterative development models"
          },
          {
            "key": "c",
            "text": "Only in iterative and incremental development models"
          },
          {
            "key": "d",
            "text": "In sequential, incremental, and iterative development models"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct. This rule holds for all SDLC models",
        "rationaleImage": null
      },
      {
        "id": "A-10",
        "number": "10",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.3",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following statements BEST describes the acceptance test-driven development (ATDD) approach?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "In ATDD, acceptance criteria are typically created based on the given/when/then format"
          },
          {
            "key": "b",
            "text": "In ATDD, test cases are mainly created at component testing and are code-oriented"
          },
          {
            "key": "c",
            "text": "In ATDD, tests are created, based on acceptance criteria to drive the development of the related software"
          },
          {
            "key": "d",
            "text": "in ATDD, tests are based on the desired behavior of the software, which makes it easier for team members to understand them"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. It is more often used in behavior-driven development (BDD)\nb) Is not correct. It is the description of test-driven development (TDD)\nc) Is correct. In acceptance test-driven development (ATDD) tests are written from acceptance criteria as part of the design process\nd) Is not correct. It is used in BDD",
        "rationaleImage": null
      },
      {
        "id": "A-11",
        "number": "11",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.5",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT an example of the shift-left approach?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Reviewing the user requirements before they are formally accepted by the stakeholders"
          },
          {
            "key": "b",
            "text": "Writing a component test before the corresponding code is written"
          },
          {
            "key": "c",
            "text": "Executing a performance efficiency test for a component during component testing"
          },
          {
            "key": "d",
            "text": "Writing a test script before setting up the configuration management process"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Early review is an example of the shift-left approach\nb) Is not correct. TDD is an example of the shift-left approach\nc) Is not correct. Early non-functional testing is an example of the shift-left approach\nd) Is correct. Test scripts should be subject to configuration management, so it makes no sense to create the test scripts before this process is set up",
        "rationaleImage": null
      },
      {
        "id": "A-12",
        "number": "12",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.6",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the arguments below would you use to convince your manager to organize retrospectives at the end of each release cycle?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Retrospectives are very popular these days and clients would appreciate it if we added them to our processes"
          },
          {
            "key": "b",
            "text": "Organizing retrospectives will save the organization money because without them end user representatives do not provide immediate feedback about the product"
          },
          {
            "key": "c",
            "text": "Process weaknesses identified during the retrospective can be analyzed and serve as a to do list for the organization’s continuous process improvement program"
          },
          {
            "key": "d",
            "text": "Retrospectives embrace five values including courage and respect, which are crucial to maintain continuous improvement in the organization"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Retrospectives are more useful for identifying improvement opportunities and have little importance for clients\nb) Is not correct. Retrospectives are not aimed to collect feedback about the product, but about the process. Additionally, retrospectives are internal activity for the team and should not include end user representatives\nc) Is correct. Regularly conducted retrospectives, when appropriate follow up activities occur, are critical to continual improvement of development and testing\nd) Is not correct. Courage and respect are values of Extreme Programming and are not closely related to retrospectives",
        "rationaleImage": null
      },
      {
        "id": "A-13",
        "number": "13",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which types of failures (1-4) fit which test levels (A-D) BEST?\n\n1. Failures in system behavior as it deviates from the user’s business needs\n2. Failures in communication between components\n3. Failures in logic in the code\n4. Failures in not correctly implemented business rules\n\nA. Component testing\nB. Component integration testing\nC. System testing\nD. Acceptance testing",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1D, 2B, 3A, 4C"
          },
          {
            "key": "b",
            "text": "1D, 2B, 3C, 4A"
          },
          {
            "key": "c",
            "text": "1B, 2A, 3D, 4C"
          },
          {
            "key": "d",
            "text": "1C, 2B, 3A, 4D"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Considering:\n• The test basis for acceptance testing is the user’s business needs (1D)\n• Communication between components is tested during component integration testing (2B)\n• Failures in logic can be found during component testing (3A)\n• Business rules are the test basis for system testing (4C)\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-14",
        "number": "14",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.3",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You are testing a user story with three acceptance criteria: AC1, AC2 and AC3. AC1 is covered by test case TC1, AC2 by TC2, and AC3 by TC3. The test execution history had three test runs on three consecutive versions of the software as follows:\n\n| | Execution 1 | Execution 2 | Execution 3 |\n| --- | --- | --- | --- |\n| TC1 | (1) Failed | (4) Passed | (7) Passed |\n| TC2 | (2) Passed | (5) Failed | (8) Passed |\n| TC3 | (3) Failed | (6) Failed | (9) Passed |\n\nTests are repeated once you are informed that all defects found in the test run are corrected and a new version of the software is available.\nWhich of the above tests are executed as regression tests?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Only 4, 7, 8, 9"
          },
          {
            "key": "b",
            "text": "Only 5, 7"
          },
          {
            "key": "c",
            "text": "Only 4, 6, 8, 9"
          },
          {
            "key": "d",
            "text": "Only 5, 6"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Because TC1 and TC3 failed in Execution 1 (i.e., test (1) and test (3)), test (4) and test (6) are confirmation tests.\nBecause TC2 and TC3 failed in Execution 2 (i.e., tests (5) and (6)), test (8) and test (9) are also confirmation tests.\nTC2 passed in Execution 1 (i.e., test (2)), so test (5) is a regression test.\nTC1 passed in the Execution 2 (i.e., test (4)), so test (7) is also a regression test.\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-15",
        "number": "15",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.1.2",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT a benefit of static testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Having less expensive defect management due to the ease of detecting defects later in the SDLC"
          },
          {
            "key": "b",
            "text": "Fixing defects found during static testing is generally much less expensive than fixing defects found during dynamic testing"
          },
          {
            "key": "c",
            "text": "Finding coding defects that might not have been found by only performing dynamic testing"
          },
          {
            "key": "d",
            "text": "Detecting gaps and inconsistencies in requirements"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Defect management is no less expensive. Finding and fixing defects later in the SDLC is more costly\nb) Is not correct. This is a benefit of static testing\nc) Is not correct. This is a benefit of static testing\nd) Is not correct. This is a benefit of static testing",
        "rationaleImage": null
      },
      {
        "id": "A-16",
        "number": "16",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.1",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a benefit of early and frequent feedback?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It improves the test process for future projects"
          },
          {
            "key": "b",
            "text": "It forces customers to prioritize their requirements based on agreed risks"
          },
          {
            "key": "c",
            "text": "It provides a measure for the quality of changes"
          },
          {
            "key": "d",
            "text": "It helps avoid requirements misunderstandings"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Feedback can improve the test process, but if one only wants to improve future projects, the feedback does not need to come early or frequently\nb) Is not correct. Feedback is not used to prioritize requirements\nc) Is not correct. There is no one, recommended way to measure quality of changes. Also, this is not one of the benefits of early feedback that are mentioned in section 3.2.1\nd) Is correct. Early and frequent feedback can prevent misunderstandings about requirements",
        "rationaleImage": null
      },
      {
        "id": "A-17",
        "number": "17",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.4",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "The reviews being used in your organization have the following attributes:\n\n• There is the role of a scribe\n• The main purpose is to evaluate quality\n• The meeting is led by the author of the work product\n• There is individual preparation\n• A review report is produced\n\nWhich of the following review types is MOST likely being used?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Informal review"
          },
          {
            "key": "b",
            "text": "Walkthrough"
          },
          {
            "key": "c",
            "text": "Technical review"
          },
          {
            "key": "d",
            "text": "Inspection"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Considering the attributes:\n• Specified for walkthroughs, technical reviews, and inspections; thus, the reviews being performed cannot be informal reviews\n• The purpose of evaluating quality is one of the most important objectives of a walkthrough\n• This is not allowed for inspections and is typically not done in technical reviews. A moderator is needed in walkthroughs and is allowed for informal reviews\n• All types of reviews can include individual preparation (even informal reviews)\n• All types of reviews can produce a review report, although informal reviews do not require documentation\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-18",
        "number": "18",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.5",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of these statements is NOT a factor that contributes to successful reviews?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Participants should dedicate adequate time for the review"
          },
          {
            "key": "b",
            "text": "Splitting large work products into small parts to make the required effort less intense"
          },
          {
            "key": "c",
            "text": "Participants should avoid behaviors that might indicate boredom, exasperation, or hostility to other participants"
          },
          {
            "key": "d",
            "text": "Failures found should be acknowledged, appreciated, and handled objectively"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Adequate time for individuals is a success factor\nb) Is not correct. Splitting work products into small adequate parts is a success factor\nc) Is not correct. Avoiding behaviors that might indicate boredom, exasperation, etc. is a success factor\nd) Is correct. During reviews one can find defects, not failures",
        "rationaleImage": null
      },
      {
        "id": "A-19",
        "number": "19",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.1.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is a characteristic of experience-based test techniques?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test cases are created based on detailed design information"
          },
          {
            "key": "b",
            "text": "Items tested within the interface code section are used to measure coverage"
          },
          {
            "key": "c",
            "text": "The test techniques heavily rely on the tester’s knowledge of the software and the business domain"
          },
          {
            "key": "d",
            "text": "The test cases are used to identify deviations from the requirements"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. This is a common characteristic of white-box test techniques. Test conditions, test cases, and test data are derived from a test basis that may include code, software architecture, detailed design, or any other source of information regarding the structure of the software.\nb) Is not correct. This is a common characteristic of white-box test techniques. Coverage is measured based on the items tested within a selected structure and the test technique applied to the test basis\nc) Is correct. This is a common characteristic of experience-based test techniques. This knowledge and experience include expected use of the software, its environment, likely defects, and the distribution of those defects is used to define tests\nd) Is not correct. This is a common characteristic of black-box test techniques. Test cases may be used to detect gaps within requirements and the implementation of the requirements, as well as deviations from the requirements",
        "rationaleImage": null
      },
      {
        "id": "A-20",
        "number": "20",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.1",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a simplified apartment search form which has only two search criteria:\n\n• floor (with three possible options: ground floor; first floor; second or higher floor)\n• garden type (with three possible options: no garden; small garden; large garden)\n\nEach of the apartment on the ground floor has a garden, apartments on higher floors don’t. The form has a built-in validation mechanism that will not allow you to use the search criteria which violate this rule.\n\nEach test has two input values: floor and garden type. You want to apply equivalence partitioning (EP) to cover each floor and each garden type in your tests.\n\nWhat is the minimal number of test cases to achieve 100% EP coverage for valid partitions?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "3"
          },
          {
            "key": "b",
            "text": "4"
          },
          {
            "key": "c",
            "text": "5"
          },
          {
            "key": "d",
            "text": "6"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "The situation presented in the question is described in the syllabus as “each choice” coverage.\n“Small garden” and “large garden” can go only with “ground floor”, so we need two test cases with “ground floor” which cover these two “garden type” partitions.\nWe need two more test cases to cover the two other “floor” partitions. The remaining ”garden type” partition of “no garden” is covered by these tests.\nWe need a total of four test cases:\nTC1 (ground floor, small garden)\nTC2 (ground floor, large garden)\nTC3 (first floor, no garden)\nTC4 (second or higher floor, no garden)\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-21",
        "number": "21",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.2",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a system that calculates the final course grade for a given student.\n\nThe final grade is assigned based on the final result, according to the following rules:\n\n• 0 – 50 points: failed\n• 51 – 60 points: fair\n• 61 – 70 points: satisfactory\n• 71 – 80 points: good\n• 81 – 90 points: very good\n• 91 – 100 points: excellent\n\nYou have prepared the following set of test cases:\n\n| | Final result | Final grade |\n| --- | --- | --- |\n| TC1 | 91 | excellent |\n| TC2 | 50 | failed |\n| TC3 | 81 | very good |\n| TC4 | 60 | fair |\n| TC5 | 70 | satisfactory |\n| TC6 | 80 | good |\n\nWhat is the 2-value boundary value analysis (BVA) coverage for the final result that is achieved with the existing test cases?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "50%"
          },
          {
            "key": "b",
            "text": "60%"
          },
          {
            "key": "c",
            "text": "33.3%"
          },
          {
            "key": "d",
            "text": "100%"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "There are 12 boundary values for the final result values: 0, 50, 51, 60, 61, 70, 71, 80, 81, 90, 91, and 100.\nThe test cases cover six of them (TC1 – 91, TC2 – 50, TC3 – 81, TC4 – 60, TC5 – 70 and TC7 – 51).\nTherefore, the test cases cover 6/12 = 50%.\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-22",
        "number": "22",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Your favorite bicycle daily rental store has just introduced a new Customer Relationship Management system and asked you, one of their most loyal members, to test it.\n\nThe implemented features are as follows:\n\n• Anyone can rent a bicycle, but members receive a 20% discount\n• However, if the return deadline is missed, the discount is no longer available\n• After 15 rentals, members get a gift: a T-Shirt\n\nDecision table describing the implemented features looks as follows:\n\n| Conditions | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Being a member | T | T | T | T | F | F | F | F |\n| Missed deadline | T | F | T | F | T | F | F | T |\n| 15th rental | F | F | T | T | F | F | T | T |\n| **Actions** | | | | | | | | |\n| 20% discount | | X | | X | | | | |\n| Gift T-Shirt | | | X | X | | | | X |\n\nBased ONLY on the feature description of the Customer Relationship Management system, which of the above rules describes an impossible situation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "R4"
          },
          {
            "key": "b",
            "text": "R2"
          },
          {
            "key": "c",
            "text": "R6"
          },
          {
            "key": "d",
            "text": "R8"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. A member without a missed deadline can get a discount and a gift T-Shirt after 15 bicycle rentals\nb) Is not correct. A member without a missed deadline can get a discount but no gift T-Shirt until they rented a bicycle 15 times\nc) Is not correct. Non-members cannot get a discount, even if they did not miss a deadline yet\nd) Is correct. No discount as a non-member that has also missed a deadline, but only members can receive a gift T-Shirt. Hence, the action is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-23",
        "number": "23",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.4",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You test a system whose lifecycle is modeled by the state transition diagram shown below. The system starts in the INIT state and ends its operation in the OFF state.\n\nWhat is the MINIMAL number of test cases to achieve valid transitions coverage?",
        "image": "assets/diagrams/set_a_q_260.png",
        "options": [
          {
            "key": "a",
            "text": "4"
          },
          {
            "key": "b",
            "text": "2"
          },
          {
            "key": "c",
            "text": "7"
          },
          {
            "key": "d",
            "text": "3"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "“test” and “error” transitions cannot occur in one test case.\nNeither can both “done” transitions.\nThis means we need at least three test cases to achieve transition coverage. For example:\nTC1: test, done\nTC2: run, error, done\nTC3: run, pause, resume, pause, done\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "A-24",
        "number": "24",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Your test suite achieved 100% statement coverage. What is the consequence of this fact?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Each instruction in the code that contains a defect has been executed at least once"
          },
          {
            "key": "b",
            "text": "Any test suite containing more test cases than your test suite will also achieve 100% statement coverage"
          },
          {
            "key": "c",
            "text": "Each path in the code has been executed at least once"
          },
          {
            "key": "d",
            "text": "Every combination of input values has been tested at least once"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Since 100% statement coverage is achieved, every statement, including the ones with defects, must have been executed and evaluated at least once\nb) Is not correct. Coverage depends on what is tested, not on the number of test cases. For example, for code “if (x==0) y=1”, one test case (x=0) achieves 100% statement coverage, but two test cases (x=1) and (x=2) together achieve only 50% statement coverage\nc) Is not correct. If there is a loop in the code there may be an infinite number of possible paths, so it is not possible to execute all the possible paths in the code\nd) Is not correct. Exhaustive testing is not possible (see the seven testing principles section in the syllabus). For example, for code “input x; print x” any single test with arbitrary x achieves 100% statement coverage, but covers one input value",
        "rationaleImage": null
      },
      {
        "id": "A-25",
        "number": "25",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT true for white-box testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "During white-box testing the entire software implementation is considered"
          },
          {
            "key": "b",
            "text": "White-box coverage metrics can help identify additional tests to increase code coverage"
          },
          {
            "key": "c",
            "text": "White-box test techniques can be used in static testing"
          },
          {
            "key": "d",
            "text": "White-box testing can help identify gaps in requirements implementation"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The fundamental strength of white-box test techniques is that the entire software implementation is taken into account during testing\nb) Is not correct. White-box coverage measures provide an objective measure of coverage and provide the necessary information to allow additional tests to be generated to increase this coverage\nc) Is not correct. White-box test techniques can be used to perform reviews (static testing)\nd) Is correct. This is the weakness of the white-box test techniques. They are not able to identify the missing implementation, because they are based solely on the test object structure, not on the requirements specification",
        "rationaleImage": null
      },
      {
        "id": "A-26",
        "number": "26",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describes the concept behind error guessing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Error guessing involves using your knowledge and experience of defects found in the past and typical errors made by developers"
          },
          {
            "key": "b",
            "text": "Error guessing involves using your personal experience of development and the errors you made as a developer"
          },
          {
            "key": "c",
            "text": "Error guessing requires you to imagine that you are the user of the test object and to guess errors the user could make interacting with it"
          },
          {
            "key": "d",
            "text": "Error guessing requires you to rapidly duplicate the development task to identify the sort of errors a developer might make"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The basic concept behind error guessing is that the tester tries to guess what errors may have been made by the developer and what defects may be in the test object based on past experience (and sometimes checklists)\nb) Is not correct. Although a tester who used to be a developer may use their personal experience to help them when performing error guessing, the test technique is not based on prior knowledge of development\nc) Is not correct. Error guessing is not a usability technique for guessing how users may fail to interact with the test object\nd) Is not correct. Duplicating the development task has several flaws that make it impractical, such as the tester having equivalent skills to the developer and the time involved to perform the development. It is not error guessing",
        "rationaleImage": null
      },
      {
        "id": "A-27",
        "number": "27",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "In your project there has been a delay in the release of a brand-new application and test execution started late, but you have very detailed domain knowledge and good analytical skills. The full list of requirements has not yet been shared with the team, but management is asking for some test results to be presented.\n\nWhich test technique fits BEST in this situation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Checklist-based testing"
          },
          {
            "key": "b",
            "text": "Error guessing"
          },
          {
            "key": "c",
            "text": "Exploratory testing"
          },
          {
            "key": "d",
            "text": "Branch testing"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. This is a new product. You probably do not have a checklist yet and test conditions might not be known due to missing requirements\nb) Is not correct. This is a new product. You probably do not have enough information to make correct error guesses\nc) Is correct. Exploratory testing is most useful when there are few known specifications and/or there is a pressing timeline for testing\nd) Is not correct. Branch testing is time-consuming, and your management is asking about some test results now. Also, branch testing does not involve domain knowledge",
        "rationaleImage": null
      },
      {
        "id": "A-28",
        "number": "28",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describes the way acceptance criteria can be documented?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Performing retrospectives to determine the actual needs of the stakeholders regarding a given user story"
          },
          {
            "key": "b",
            "text": "Using the given/when/then format to describe an example test condition related to a given user story"
          },
          {
            "key": "c",
            "text": "Using verbal communication to reduce the risk of misunderstanding the acceptance criteria by others"
          },
          {
            "key": "d",
            "text": "Documenting risks related to a given user story in a test plan to facilitate the risk-based testing of a given user story"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Retrospectives are used to capture lessons learned and to improve the development and testing process, not to document the acceptance criteria\nb) Is correct. This is the standard way to document acceptance criteria\nc) Is not correct. Verbal communication does not allow to physically document the acceptance criteria as part of a user story (”card” aspect in the 3C’s model)\nd) Is not correct. Acceptance criteria are related to a user story, not a test plan. Also, acceptance criteria are the conditions that have to be fulfilled to decide if the user story is complete. Risks are not such conditions",
        "rationaleImage": null
      },
      {
        "id": "A-29",
        "number": "29",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Consider the following user story:\n\nAs an Editor\nI want to review content before it is published\nso that I can ensure the grammar is correct\n\nand its acceptance criteria:\n\n• The user can log in to the content management system with \"Editor\" role\n• The editor can view existing content pages\n• The editor can edit the page content\n• The editor can add markup comments\n• The editor can save changes\n• The editor can reassign to the \"content owner\" role to make updates\n\nWhich of the following is the BEST example of an ATDD test for this user story?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test if the editor can save the document after edit the page content"
          },
          {
            "key": "b",
            "text": "Test if the content owner can log in and make updates to the content"
          },
          {
            "key": "c",
            "text": "Test if the editor can schedule the edited content for publication"
          },
          {
            "key": "d",
            "text": "Test if the editor can reassign to another editor to make updates"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. This test covers two acceptance criteria: one about editing the document and one about saving changes\nb) Is not correct. Acceptance criteria cover the editor activities, not the content owner activities\nc) Is not correct. Scheduling the edited content for publication may be a nice feature, but it is not covered by the acceptance criteria\nd) Is not correct. Acceptance criteria state about reassigning from an editor to the content owner, not to another editor",
        "rationaleImage": null
      },
      {
        "id": "A-30",
        "number": "30",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.2",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "How do testers add value to iteration and release planning?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Testers determine the priority of the user stories to be developed"
          },
          {
            "key": "b",
            "text": "Testers focus only on the functional aspects of the system to be tested"
          },
          {
            "key": "c",
            "text": "Testers participate in the detailed risk identification and risk assessment of user stories"
          },
          {
            "key": "d",
            "text": "Testers guarantee the release of high-quality software through early test design during the release planning"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Priorities for user stories are determined by the business representative together with the development team\nb) Is not correct. Testers focus on both functional and non-functional aspects of the system to be tested\nc) Is correct. According to the syllabus, this is one of the ways testers add value to iteration and release planning\nd) Is not correct. Early test design is not part of release planning. Early test design does not automatically guarantee the release of quality software",
        "rationaleImage": null
      },
      {
        "id": "A-31",
        "number": "31",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which TWO of the following options are the exit criteria for testing a system?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test environment readiness"
          },
          {
            "key": "b",
            "text": "The ability to log in to the test object by the tester"
          },
          {
            "key": "c",
            "text": "Estimated defect density is reached"
          },
          {
            "key": "d",
            "text": "Requirements are translated into given/when/then format"
          },
          {
            "key": "e",
            "text": "Regression tests are automated"
          }
        ],
        "correctAnswers": [
          "c",
          "e"
        ],
        "rationale": "a) Is not correct. Test environment readiness is a resource availability criterion; hence it belongs to the entry criteria\nb) Is not correct. This is a resource availability criterion; hence it belongs to the entry criteria\nc) Is correct. Estimated defect density is a measure of diligence; hence it belongs to the exit criteria.\nd) Is not correct. Requirements translated into a given format result in testable requirements; hence it belongs to the entry criteria\ne) Is correct. Automation of regression tests is a completion criterion; hence it belongs to the exit criteria",
        "rationaleImage": null
      },
      {
        "id": "A-32",
        "number": "32",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.4",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Your team uses the three-point estimation technique to estimate the test effort for a new high-risk feature. The following estimates were made:\n\n• Most optimistic estimation: 2 person-hours\n• Most likely estimation: 11 person-hours\n• Most pessimistic estimation: 14 person-hours\n\nWhat is the final estimate?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "9 person-hours"
          },
          {
            "key": "b",
            "text": "14 person-hours"
          },
          {
            "key": "c",
            "text": "11 person-hours"
          },
          {
            "key": "d",
            "text": "10 person-hours"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "In the three-point estimation technique:\nE = (optimistic + 4*most likely + pessimistic)/6\nE = (2+(4*11)+14)/6 = 10\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "A-33",
        "number": "33",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.5",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a mobile application that allows users to find a nearby restaurant based on the type of food they want to eat. Consider the following list of test cases, priorities (i.e., a smaller number means a higher priority), and dependencies:\n\n| Test case number | Test condition covered | Priority | Logical dependency |\n| --- | --- | --- | --- |\n| TC 001 | Select type of food | 3 | none |\n| TC 002 | Select restaurant | 2 | TC 001 |\n| TC 003 | Get direction | 1 | TC 002 |\n| TC 004 | Call restaurant | 2 | TC 002 |\n| TC 005 | Make reservation | 3 | TC 002 |\n\nWhich of the following test cases should be executed as the third one?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "TC 003"
          },
          {
            "key": "b",
            "text": "TC 005"
          },
          {
            "key": "c",
            "text": "TC 002"
          },
          {
            "key": "d",
            "text": "TC 001"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Test TC 001 must come first, followed by TC 002, to satisfy dependencies.\nAfterwards, TC 003 to satisfy priority and then TC 004, followed by TC 005.\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-34",
        "number": "34",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.7",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Consider the following test categories (1-4) and agile testing quadrants (A-D):\n\n1. Usability testing\n2. Component testing\n3. Functional testing\n4. Reliability testing\n\nA. Agile testing quadrant Q1: technology facing, supporting the development team\nB. Agile testing quadrant Q2: business facing, supporting the development team\nC. Agile testing quadrant Q3: business facing, critique the product\nD. Agile testing quadrant Q4: technology facing, critique the product\n\nHow do the following test categories map onto the agile testing quadrants?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1C, 2A, 3B, 4D"
          },
          {
            "key": "b",
            "text": "1D, 2A, 3C, 4B"
          },
          {
            "key": "c",
            "text": "1C, 2B, 3D, 4A"
          },
          {
            "key": "d",
            "text": "1D, 2B, 3C, 4A"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Considering:\n• Usability testing is in Q3 (1 – C)\n• Component testing is in Q1 (2 – A)\n• Functional testing is in Q2 (3 – B)\n• Reliability testing is in Q4 (4 – D)\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-35",
        "number": "35",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.2.4",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "During a risk analysis the following risk was identified and assessed:\n\n• Risk: Response time is too long to generate a report\n• Risk likelihood: medium; risk impact: high\n• Response to risk:\n  o An independent test team performs performance efficiency testing during system testing\n  o A selected sample of end users performs alpha testing and beta testing before the release\n\nWhat measure is proposed to be taken in response to this analyzed risk?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Risk acceptance"
          },
          {
            "key": "b",
            "text": "Contingency plan"
          },
          {
            "key": "c",
            "text": "Risk mitigation"
          },
          {
            "key": "d",
            "text": "Risk transfer"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. We do not accept the risk; concrete actions are proposed\nb) Is not correct. No contingency plans are proposed\nc) Is correct. The proposed actions are related to testing, which is a form of risk mitigation\nd) Is not correct. Risk is not transferred but mitigated",
        "rationaleImage": null
      },
      {
        "id": "A-36",
        "number": "36",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.3.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which work product can be used by an agile team to show the amount of work that has been completed and the amount of total work remaining for a given iteration?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Acceptance criteria"
          },
          {
            "key": "b",
            "text": "Defect report"
          },
          {
            "key": "c",
            "text": "Test completion report"
          },
          {
            "key": "d",
            "text": "Burndown chart"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Acceptance criteria are the conditions used to decide whether the user story is ready. They cannot show work progress\nb) Is not correct. Defect reports inform about the defects. They do not show work progress\nc) Is not correct. Test completion report can be created after the iteration is finished, so it will not show the progress continuously within an iteration\nd) Is correct. Burndown charts are a graphical representation of work left to do versus time remaining. They are updated daily, so they can continuously show the work progress",
        "rationaleImage": null
      },
      {
        "id": "A-37",
        "number": "37",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.4.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You need to update one of the automated test scripts to be in line with a new requirement. Which process indicates that you create a new version of the test script in the test repository?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Traceability management"
          },
          {
            "key": "b",
            "text": "Maintenance testing"
          },
          {
            "key": "c",
            "text": "Configuration management"
          },
          {
            "key": "d",
            "text": "Requirements engineering"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Traceability is the relationship between two or more work products, not between different versions of the same work product\nb) Is not correct. Maintenance testing is about testing changes; it is not related closely to versioning\nc) Is correct. To support testing, configuration management may involve the version control of all test items\nd) Is not correct. Requirements engineering is the elicitation, documentation, and management of requirements; it is not closely related to test script versioning",
        "rationaleImage": null
      },
      {
        "id": "A-38",
        "number": "38",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.5.1",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You received the following defect report from the developers stating that the anomaly described in this test report is not reproducible.\n\nApplication hangs up\n\n2022-May-03 – John Doe – Rejected\n\nThe application hangs up after entering “Test input: $ä” in the Name field on the new user creation screen. Tried to log off, log in with test_admin01 account, same issue. Tried with other test admin accounts, same issue. No error message received; log (see attached) contains fatal error notification. Based on the test case TC-1305, the application should accept the provided input and create the user. Please fix with high priority, this feature is related to REQ-0012, which is a critical new business requirement.\n\nWhat critical information is MISSING from this test report that would have been useful for the developers?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Expected result and actual result"
          },
          {
            "key": "b",
            "text": "References and defect status"
          },
          {
            "key": "c",
            "text": "Test environment and test item"
          },
          {
            "key": "d",
            "text": "Priority and severity"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The expected result is “the application should accept the provided input and create the user”. The actual result is “The application hangs up after entering “Test input. $ä””.\nb) Is not correct. There is a reference to the test case and to the related requirement and it states that the defect is rejected. Also, the defect status would not be very helpful for the developers\nc) Is correct. We do not know in which test environment the anomaly was detected, and we also do not know which application (and its version) is affected\nd) Is not correct. The defect report states that the anomaly is urgent, that it is a global issue (i.e., many, if not all, test administration accounts are affected) and states the impact is high for business stakeholders",
        "rationaleImage": null
      },
      {
        "id": "A-39",
        "number": "39",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.1.1",
        "chapter": 6,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which test activity does a data preparation tool support?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test monitoring and test control"
          },
          {
            "key": "b",
            "text": "Test analysis"
          },
          {
            "key": "c",
            "text": "Test design and test implementation"
          },
          {
            "key": "d",
            "text": "Test completion"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Test monitoring involves the ongoing checking of all activities and comparison of actual progress against the test plan. Test control involves taking the actions necessary to meet the test objectives of the test plan. No test data are prepared during these activities.\nb) Is not correct. Test analysis includes analysis of the test basis to identify test conditions and prioritize them. Test data are not prepared during this activity.\nc) Is correct. Test design and implementation can both include the identification, creation or acquisition of the testware necessary for test execution (e.g., test data).\nd) Is not correct. Test completion activities occur at project milestones (e.g., release, end of iteration, test level completion), so it is too late for preparing test data.",
        "rationaleImage": null
      },
      {
        "id": "A-40",
        "number": "40",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.2.1",
        "chapter": 6,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which item correctly identifies a potential risk of performing test automation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It may introduce unknown regressions in production"
          },
          {
            "key": "b",
            "text": "Sufficient efforts to maintain testware may not be properly allocated"
          },
          {
            "key": "c",
            "text": "Testing tools and associated testware may not be sufficiently relied upon"
          },
          {
            "key": "d",
            "text": "It may reduce the time allocated for manual testing"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Test automation does not introduce unknown regressions in production\nb) Is correct. Wrong allocation of effort to maintain testware is a risk\nc) Is not correct. Test tools must be selected so that they and their testware can be relied upon\nd) Is not correct. The primary goal of test automation is to reduce manual testing. So, this is a benefit, not a risk",
        "rationaleImage": null
      },
      {
        "id": "A-A1",
        "number": "A1",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.1.2",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You were given a task to analyze and fix causes of failures in a new system to be released. Which activity are you performing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Debugging"
          },
          {
            "key": "b",
            "text": "Software testing"
          },
          {
            "key": "c",
            "text": "Requirement elicitation"
          },
          {
            "key": "d",
            "text": "Defect management"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Debugging is the process of finding, analyzing, and removing the causes of failures in a component or system\nb) Is not correct. Testing is the process concerned with planning, preparation and evaluation of a component or system and related work products to determine that they satisfy specified requirements, to demonstrate that they are fit for purpose and to detect defects. It is not related to fixing causes of failures\nc) Is not correct. Requirement elicitation is the process of gathering, capturing, and consolidating requirements from available sources. It is not related to fixing causes of failures\nd) Is not correct. Defect management is the process of recognizing, recording, classifying, investigating, resolving, and disposing of defects. It is not related to fixing causes of failures",
        "rationaleImage": null
      },
      {
        "id": "A-A2",
        "number": "A2",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.2.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "In many software organizations the test department is called the Quality Assurance (QA) department. Is this sentence correct or not and why?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It is correct. Testing and QA mean exactly the same thing"
          },
          {
            "key": "b",
            "text": "It is correct. These names can be used interchangeably because both testing and QA focus their activities on the same quality issues"
          },
          {
            "key": "c",
            "text": "It is not correct. Testing is something more; testing includes all activities with regard to quality. QA focuses on quality-related processes"
          },
          {
            "key": "d",
            "text": "It is not correct. QA is focused on quality-related processes while testing concentrates on demonstrating that a component or system is fit for purpose and to detect defects"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "Considering:\nTesting and quality assurance are not the same. Testing is the process consisting of all software development lifecycle (SDLC) activities, both static and dynamic, concerned with planning, preparation and evaluation of a component or system and related work products to determine that they satisfy specified requirements, to demonstrate that they are fit for purpose and to detect defects. Quality assurance is focused on establishing, introducing, monitoring, improving, and adhering to the quality-related processes.\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "A-A3",
        "number": "A3",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.2.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "A phone ringing in a neighboring cubicle distracts a programmer causing him to improperly program the logic that checks the upper boundary of an input variable. Later, during system testing, a tester notices that this input field accepts invalid input values.\n\nWhich of the following correctly describes an incorrectly coded upper bound?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The root cause"
          },
          {
            "key": "b",
            "text": "A failure"
          },
          {
            "key": "c",
            "text": "An error"
          },
          {
            "key": "d",
            "text": "A defect"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The root cause is the distraction that the programmer experienced while programming\nb) Is not correct. Accepting invalid inputs is a failure\nc) Is not correct. The error in thinking that put the defect in the code\nd) Is correct. The problem in the code is a defect",
        "rationaleImage": null
      },
      {
        "id": "A-A4",
        "number": "A4",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.4.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Consider the following testware.\n\n| Test Charter #04.018 | Session time: 1h |\n| --- | --- |\n| Explore: | Registration page |\n| With: | Different sets of incorrect input data |\n| To discover: | Defects related to accepting the registration process with the incorrect input |\n\nWhich test activity produces this testware as an output?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test planning"
          },
          {
            "key": "b",
            "text": "Test monitoring and test control"
          },
          {
            "key": "c",
            "text": "Test analysis"
          },
          {
            "key": "d",
            "text": "Test design"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "The testware under consideration is a test charter\nTest charters are the output from test design\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "A-A5",
        "number": "A5",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.4.4",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is the BEST example of how traceability supports testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Performing the impact analysis of a change will give information about the completion of the tests"
          },
          {
            "key": "b",
            "text": "Analyzing the traceability between test cases and test results will give information about the estimated level of residual risk"
          },
          {
            "key": "c",
            "text": "Performing the impact analysis of a change will help selecting the right test cases for regression testing"
          },
          {
            "key": "d",
            "text": "Analyzing the traceability between the test basis, the test objects and the test cases will help in selecting test data to achieve the assumed coverage of the test object"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Performing the impact analysis will not give information about completeness of tests. Analyzing the impact analysis of changes will help to select the right test cases for execution\nb) Is not correct. Traceability does not give information about the estimated level of residual risk if the test cases are not traced back to risks\nc) Is correct. Performing the impact analysis of the changes helps in selecting the test cases for the regression test\nd) Is not correct. Analyzing the traceability between the test basis, test objects and test cases does not help in selecting test data to achieve the assumed coverage of the test object. Selecting test data is more related to test analysis and test implementation, not traceability",
        "rationaleImage": null
      },
      {
        "id": "A-A6",
        "number": "A6",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-1.5.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST explains a benefit of independence of testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The use of an independent test team allows project management to assign responsibility for the quality of the final deliverable to the test team"
          },
          {
            "key": "b",
            "text": "If a test team external to the organization can be afforded, then there are distinct benefits in terms of this external team not being so easily swayed by the delivery concerns of project management and the need to meet strict delivery deadlines"
          },
          {
            "key": "c",
            "text": "An independent test team can work separately from the developers, need not be distracted with project requirement changes, and can restrict communication with the developers to defect reporting through the defect management system"
          },
          {
            "key": "d",
            "text": "When specifications contain ambiguities and inconsistencies, assumptions are made on their interpretation, and an independent tester can be useful in questioning those assumptions and the interpretation made by the developer"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Quality should be the responsibility of everyone working on the project and not the sole responsibility of the test team\nb) Is not correct. First, it is not a benefit if an external test team does not meet delivery deadlines, and second, there is no reason to believe that external test teams will feel they do not have to meet strict delivery deadlines\nc) Is not correct. It is bad practice for the test team to work in complete isolation, and we would expect an external test team to be concerned with changing project requirements and communicating well with developers\nd) Is correct. Specifications are never perfect, meaning that assumptions will have to be made by the developer. An independent tester is useful in that they can challenge and verify the assumptions and subsequent interpretation made by the developer",
        "rationaleImage": null
      },
      {
        "id": "A-A7",
        "number": "A7",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-2.1.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "You are working as a tester in the team that follows the V-model. Which of the following activities CAN be performed in the initial phases of the SDLC?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Dynamic test execution"
          },
          {
            "key": "b",
            "text": "Static testing"
          },
          {
            "key": "c",
            "text": "Test planning"
          },
          {
            "key": "d",
            "text": "Acceptance test execution"
          },
          {
            "key": "e",
            "text": "Maintenance testing"
          }
        ],
        "correctAnswers": [
          "b",
          "c"
        ],
        "rationale": "a) Is not correct. The executable code is usually created in the later phases, so dynamic test execution cannot be performed early in the SDLC\nb) Is correct. In sequential development models, in the initial phases, testers participate in requirement reviews, which is a form of static testing.\nc) Is correct. Test planning could be performed early in the SDLC before the test project begins together with test analysis and test design.\nd) Is not correct. Acceptance test execution can be performed when there is a working product. In sequential SDLC models the working product is usually delivered later in the SDLC\ne) Is not correct. Maintenance testing when there is a working and deployed product, which is not done in the early phases of any SDLC.",
        "rationaleImage": null
      },
      {
        "id": "A-A8",
        "number": "A8",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-2.1.4",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following are advantages of DevOps?\n\ni. Faster product release and faster time to market\nii. Increases the need for repetitive manual testing\niii. Constant availability of executable software\niv. Reduction in the number of regression tests associated with code refactoring\nv. Setting up the test automation framework is inexpensive since everything is automated",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, ii, iv are advantages"
          },
          {
            "key": "b",
            "text": "iii, v are advantages"
          },
          {
            "key": "c",
            "text": "i, iii are advantages"
          },
          {
            "key": "d",
            "text": "ii, iv, v are advantages"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Consider:\ni. Is true. Faster product release and faster time to market is an advantage of DevOps\nii. Is false. Typically, we need less effort for manual tests because of the use of test automation\niii. Is true. Constant availability of executable software is an advantage\niv. Is false. More regression tests are needed\nv. Is false. Not everything is automated and setting up a test automation framework is expensive\n\nThus:\na) Is not correct\nb) Is not correct\nc) It is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-A9",
        "number": "A9",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-2.2.2",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You work as a tester on a project on a mobile application for food ordering for one of your clients. The client sent you a list of requirements. One of them, with high priority, says\n\n“The order must be processed in less than 10 seconds in 95% of the cases”.\n\nYou created a set of test cases in which a number of random orders were made, the processing time measured, and the test results were checked against the requirements.\n\nWhat test type did you perform?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Functional, because the test cases cover the user’s business requirement for the system"
          },
          {
            "key": "b",
            "text": "Non-functional, because they measure the system’s performance"
          },
          {
            "key": "c",
            "text": "Functional, because the test cases interact with the user interface"
          },
          {
            "key": "d",
            "text": "White-box, because we need to know the internal structure of the program to measure the order processing time"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The fact that the requirement about the system’s performance comes directly from the client and that the performance is important from the business point of view (i.e., high priority) does not make these tests functional, because they do not check “what” the system does, but “how” (i.e., how fast the orders are processed)\nb) Is correct. This is an example of testing for performance efficiency, a type of non-functional testing\nc) Is not correct. From the scenario, we do not know if interacting with the user interface is a part of the test conditions. But even if we did, the main test objective of these tests is to check the performance, not the usability\nd) Is not correct. We do not need to know the internal structure of the code to perform the performance efficiency testing. One can execute performance efficiency tests without structural knowledge",
        "rationaleImage": null
      },
      {
        "id": "A-A10",
        "number": "A10",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-2.3.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Your organization’s test strategy suggests that once a system is going to be retired, data migration shall be tested. As part of what test type is this testing MOST likely to be performed?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Maintenance testing"
          },
          {
            "key": "b",
            "text": "Regression testing"
          },
          {
            "key": "c",
            "text": "Reliability testing"
          },
          {
            "key": "d",
            "text": "Integration testing"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. When a system is retired, this can require testing of data migration, which is a form of maintenance testing\nb) Is not correct. Regression testing verifies whether a fix accidentally affected the behavior of other parts of the code, but now we are talking about data migration to a new system\nc) Is not correct. Portability testing focuses on transferring the system to another environment\nd) Is not correct. Integration testing focuses on interactions between components and/or systems, not on data migration. Also, it is not a test type, but a test level.",
        "rationaleImage": null
      },
      {
        "id": "A-A11",
        "number": "A11",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-3.1.1",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "The following is a list of the work products produced in the SDLC.\n\ni. Business requirements\nii. Schedule\niii. Test budget\niv. Third-party executable code\nv. User stories and their acceptance criteria\n\nWhich of them can be reviewed?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i and iv can be reviewed"
          },
          {
            "key": "b",
            "text": "i, ii, iii and iv can be reviewed"
          },
          {
            "key": "c",
            "text": "i, ii, iii, and v can be reviewed"
          },
          {
            "key": "d",
            "text": "iii, iv, v can be reviewed"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Only third-party executable code cannot be reviewed.\n\nThus:\na) Is not correct\nb) Is not correct\nc) It is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-A12",
        "number": "A12",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-3.1.3",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Decide which of the following statements (i-v) are true for static testing.\n\ni. Abnormal external behaviors are easier to identify with this testing\nii. Discrepancies from a coding standard are easier to find with this testing\niii. It identifies failures caused by defects when the software is run\niv. Its test objective is to identify defects as early as possible\nv. Missing coverage for critical security requirements is easier to find and fix",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, iv, v are true for static testing"
          },
          {
            "key": "b",
            "text": "i, iii, iv are true for static testing"
          },
          {
            "key": "c",
            "text": "ii, iii are true for static testing"
          },
          {
            "key": "d",
            "text": "ii, iv, v are true for static testing"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "Consider:\ni. These behaviors are easily detectable while the software is running. Hence, dynamic testing shall be used to identify them\nii. This is an example of deviations from standards, which is a typical defect that is easier found with static testing\niii. If the software is executed during the test, it is dynamic testing\niv. Identifying defects as early as possible is the test objective of both static testing and dynamic testing\nv. This is an example of gaps in the test basis traceability or coverage, which is a typical defect that is easier found with static testing\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "A-A13",
        "number": "A13",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-3.2.2",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about formal reviews is TRUE?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Some reviews do not require more than one role"
          },
          {
            "key": "b",
            "text": "The review process has several activities"
          },
          {
            "key": "c",
            "text": "Documentation to be reviewed is not distributed before the review meeting, with the exception of the work product for specific review types"
          },
          {
            "key": "d",
            "text": "Defects found during the review are not reported since they are not found by dynamic testing"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. In all types of reviews there is more than one role, even in informal ones\nb) Is correct. There are several activities during the formal review process\nc) Is not correct. Documentation to be reviewed should be distributed as early as possible\nd) Is not correct. Defects found during the review should be reported",
        "rationaleImage": null
      },
      {
        "id": "A-A14",
        "number": "A14",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-3.2.3",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "What task may management take on during a formal review?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Taking overall responsibility for the review"
          },
          {
            "key": "b",
            "text": "Deciding what is to be reviewed"
          },
          {
            "key": "c",
            "text": "Ensuring the effective running of review meetings, and moderating, if necessary"
          },
          {
            "key": "d",
            "text": "Recording review information such as review decisions"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. This is the task of the review leader\nb) Is correct. This is the task of the management in a formal review\nc) Is not correct. This is the task of the moderator\nd) Is not correct. This is the task of the scribe",
        "rationaleImage": null
      },
      {
        "id": "A-A15",
        "number": "A15",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-4.2.2",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "A wine storage system uses a control device that measures the wine cell temperature T (measured in °C, rounded to the nearest degree) and alarms the user if it deviates from the optimal value of 12, according to the following rules:\n\n• if T = 12, the system says, “optimal temperature”\n• if T < 12, the system says, “temperature is too low!”\n• if T > 12, the system says, “temperature is too high!”\n\nYou want to use the 3-point boundary value analysis (BVA) to verify the behavior of the control device. A test input is a temperature in °C provided by the device.\n\nWhat is the MINIMAL set of test inputs that achieves 100% of the desired coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "11, 12, 13"
          },
          {
            "key": "b",
            "text": "10, 12, 14"
          },
          {
            "key": "c",
            "text": "10, 11, 12, 13, 14"
          },
          {
            "key": "d",
            "text": "10, 11, 13, 14"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "There are three equivalence partitions: {..., 10, 11}, {12}, and {13, 14, ...}.\nThe boundary values are 11, 12 and 13. In the three-point boundary value analysis for each boundary, we need to test the boundary and both its neighbors, so:\n• for 11 we test 10, 11, 12\n• for 12 we test 11, 12, 13\n• for 13 we test 12, 13, 14\nAltogether we need to test 10, 11, 12, 13, and 14\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-A16",
        "number": "A16",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-4.3.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about branch testing is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "If a program includes only unconditional branches, then 100% branch coverage can be achieved without executing any test cases"
          },
          {
            "key": "b",
            "text": "If the test cases exercise all unconditional branches in the code, then 100% branch coverage is achieved"
          },
          {
            "key": "c",
            "text": "If 100% statement coverage is achieved, then 100% branch coverage is also achieved"
          },
          {
            "key": "d",
            "text": "If 100% branch coverage is achieved, then all decision outcomes in each decision statement in the code are exercised"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. In this case one test case is still needed since there is at least one (unconditional) branch to be covered\nb) Is not correct. Covering only unconditional branches does not imply covering all conditional branches\nc) Is not correct. 100% branch coverage implies 100% statement coverage, not otherwise. For example, for an IF decision without the ELSE, one test is enough to achieve 100% statement coverage, but it only achieves 50% branch coverage\nd) Is correct. Each decision outcome corresponds to a conditional branch, so 100% branch coverage implies 100% coverage of the decision outcomes",
        "rationaleImage": null
      },
      {
        "id": "A-A17",
        "number": "A17",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-4.4.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You are testing a mobile application that allows customers to access and manage their bank accounts. You are running a test suite that involves evaluating each screen, and each field on each screen, against a general list of user interface best practices derived from a popular book on the topic that maximizes usability for such applications. Which of the following options BEST categorizes the test technique you are using?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Black-box"
          },
          {
            "key": "b",
            "text": "Exploratory"
          },
          {
            "key": "c",
            "text": "Checklist-based"
          },
          {
            "key": "d",
            "text": "Error guessing"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The book provides general guidance, and is not a formal requirements document, a specification, or a set of use cases, user stories, or business processes\nb) Is not correct. While you could consider the list as a set of test charters, it more closely resembles the list of test conditions to be checked\nc) Is correct. The list of user interface best practices is the list of test conditions to be systematically checked\nd) Is not correct. The tests are not focused on failures that could occur, but rather on knowledge about what is important for the user, in terms of usability",
        "rationaleImage": null
      },
      {
        "id": "A-A18",
        "number": "A18",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-4.5.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describe the collaborative approach to user story writing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "User stories are created by testers and developers and then accepted by business representatives"
          },
          {
            "key": "b",
            "text": "User stories are created by business representatives, developers, and testers together"
          },
          {
            "key": "c",
            "text": "User stories are created by business representatives and verified by developers and testers"
          },
          {
            "key": "d",
            "text": "User stories are created in a way that they are independent, negotiable, valuable, estimable, small, and testable"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision\nb) Is correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision\nc) Is not correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision\nd) Is not correct. This is the list of properties that each user story should have, not the description of the collaboration-based approach",
        "rationaleImage": null
      },
      {
        "id": "A-A19",
        "number": "A19",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.1.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Consider the following part of a test plan.\n\nTesting will be performed using component testing and component integration testing. The regulations require to demonstrate that 100% branch coverage is achieved for each component classified as critical.\n\nWhich part of the test plan does this part belong to?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Communication"
          },
          {
            "key": "b",
            "text": "Risk register"
          },
          {
            "key": "c",
            "text": "Context of testing"
          },
          {
            "key": "d",
            "text": "Test approach"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach\nb) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach\nc) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach\nd) Is correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach",
        "rationaleImage": null
      },
      {
        "id": "A-A20",
        "number": "A20",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.1.4",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Your team uses planning poker to estimate the test effort for a newly required feature. There is a rule in your team that if there is no time to reach full agreement and the variation in the results is small, rules like “accept the number with the most votes” can be applied.\n\nAfter two rounds, the consensus was not reached, so the third round was initiated. You can see the test estimation results in the table below.\n\n| | Team members' estimations | | | | | | |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Round 1 | 21 | 2 | 5 | 34 | 13 | 8 | 2 |\n| Round 2 | 13 | 8 | 8 | 34 | 13 | 8 | 5 |\n| Round 3 | 13 | 8 | 13 | 13 | 13 | 13 | 8 |\n\nWhich of the following is the BEST example of the next step?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The product owner has to step in and make a final decision"
          },
          {
            "key": "b",
            "text": "Accept 13 as the final test estimate as this has most of the votes"
          },
          {
            "key": "c",
            "text": "No further action is needed. Consensus has been reached"
          },
          {
            "key": "d",
            "text": "Remove the new feature from the current release because consensus has not been reached"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. This should be a team activity and not overruled by one team member\nb) Is correct. If test estimates are not the same, but the variation in the results is small, applying rules like “accept the number with the most votes” can be applied\nc) Is not correct. There is no consensus yet as some say 13, others say 8\nd) Is not correct. A feature should not be removed only because the team cannot agree on the test estimates",
        "rationaleImage": null
      },
      {
        "id": "A-A21",
        "number": "A21",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.1.6",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is TRUE regarding the test pyramid?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It emphasizes having far more tests at the lower test levels"
          },
          {
            "key": "b",
            "text": "It suggests that each low-level test checks a large part of the functionality"
          },
          {
            "key": "c",
            "text": "It describes distribution of test types across the SDLC"
          },
          {
            "key": "d",
            "text": "It has no impact on the construction of automated tests"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The test pyramid emphasizes having a larger number of tests at the lower test levels\nb) Is not correct. It is not true that a test on a lower level tests a larger piece of functionality. Tests are more atomic and oriented on a specific logic, so it is the opposite\nc) Is not correct. Test pyramid shows how the number of tests is distributed across test levels\nd) Is not correct. The test pyramid model supports the team in test automation",
        "rationaleImage": null
      },
      {
        "id": "A-A22",
        "number": "A22",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.2.1",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "During risk analysis the team considered the following risk: “The system allows too high a discount for a customer”. The team estimated the risk impact to be very high.\n\nWhat can one say about the risk likelihood?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It is also very high. High risk impact always implies high risk likelihood"
          },
          {
            "key": "b",
            "text": "It is very low. High risk impact always implies low risk likelihood"
          },
          {
            "key": "c",
            "text": "One cannot say anything about risk likelihood. Risk impact and risk likelihood are independent."
          },
          {
            "key": "d",
            "text": "Risk likelihood is not important with such a high-risk impact. One does not need to define it."
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Risk impact and risk likelihood are independent\nb) Is not correct. Risk impact and risk likelihood are independent\nc) Is correct. Risk impact and risk likelihood are independent\nd) Is not correct. We need both factors to calculate risk level",
        "rationaleImage": null
      },
      {
        "id": "A-A23",
        "number": "A23",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.2.2",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "The following list contains risks that have been identified for a new software product to be developed:\n\ni. Management moves two experienced testers to another project\nii. The system does not comply with security standards\niii. System response time exceeds user requirements\niv. Stakeholders have inaccurate expectations\nv. Disabled people have problems when using the system\n\nWhich of them are project risks?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, iv are project risks"
          },
          {
            "key": "b",
            "text": "iv, v are project risks"
          },
          {
            "key": "c",
            "text": "i, iii are project risks"
          },
          {
            "key": "d",
            "text": "ii, v are project risks"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Consider:\ni. It is a Project risk\nii. It is a Product risk\niii. It is a Product risk\niv. It is a Project risk\nv. It is a Product risk\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "A-A24",
        "number": "A24",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.2.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is an example of how product risk analysis influences thoroughness and scope of testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The test manager monitors and reports the level of all known risks on a daily basis so the stakeholders can make an informed decision on the release date"
          },
          {
            "key": "b",
            "text": "One of the identified risks was \"Lack of support of open-source databases\", so the team decided to integrate the system with an open-source database"
          },
          {
            "key": "c",
            "text": "During the quantitative risk analysis, the team estimated the total level of all identified risks and reported it as the total residual risk before testing"
          },
          {
            "key": "d",
            "text": "Risk assessment revealed a very high level of performance risks, so it was decided to perform detailed performance efficiency testing early in the SDLC"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. This is an example of a risk monitoring activity, not risk analysis\nb) Is not correct. This is an example of an architectural decision, not related with testing\nc) Is not correct. This is an example of performing a quantitative risk analysis and is not related to thoroughness or scope of testing\nd) Is correct. This shows how risk analysis impacts the thoroughness of testing (i.e., the level of detail)",
        "rationaleImage": null
      },
      {
        "id": "A-A25",
        "number": "A25",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.3.1",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 2,
        "stem": "Which TWO of the following options are common metrics used for reporting on the quality level of the test object?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Number of defects found during system testing"
          },
          {
            "key": "b",
            "text": "Total effort on test design divided by the number of designed test cases"
          },
          {
            "key": "c",
            "text": "Number of executed test procedures"
          },
          {
            "key": "d",
            "text": "Number of defects found divided by the size of a work product"
          },
          {
            "key": "e",
            "text": "Time needed to repair a defect"
          }
        ],
        "correctAnswers": [
          "a",
          "d"
        ],
        "rationale": "a) Is correct. The number of defects found is related to the test object quality\nb) Is not correct. This is the measure of the test efficiency not the test object quality\nc) Is not correct. The number of test cases executed does not tell us anything about the quality; test results might do\nd) Is correct. defect density is related to the test object quality\ne) Is not correct. Time to repair is a process metric. It does not tell us anything about the product quality",
        "rationaleImage": null
      },
      {
        "id": "A-A26",
        "number": "A26",
        "isAppendix": true,
        "points": 1,
        "lo": "FL-5.3.2",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following pieces of information contained in a test progress report is the LEAST useful for business representatives?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Impediments to testing"
          },
          {
            "key": "b",
            "text": "Branch coverage achieved"
          },
          {
            "key": "c",
            "text": "Test progress"
          },
          {
            "key": "d",
            "text": "New risks within the test cycle"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Impediments to testing can be high-level and business-related, so this is an important piece of information for business stakeholders\nb) Is correct. Branch testing is a technical metric used by developers and technical test analysts. This information is of no interest to business representatives\nc) Is not correct. Test progress is project related, so it may be useful for business representatives\nd) Is not correct. Risks impact product quality, so it may be useful for business representatives",
        "rationaleImage": null
      }
    ]
  },
  {
    "setId": "B",
    "title": "Sample Exam Set B",
    "version": "1.7",
    "releaseDate": "April 1, 2025",
    "syllabusVersion": "4.0.1",
    "source": "ISTQB® Certified Tester Foundation Level (CTFL) v4.0 Sample Exam Set B v1.7",
    "questions": [
      {
        "id": "B-1",
        "number": "1",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.2.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is an example of why testing is necessary?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Dynamic testing increases quality by causing test objects to fail in ways that could never be achieved by the users"
          },
          {
            "key": "b",
            "text": "Static testing is used by developers to identify failures in their code earlier than can be achieved through dynamic testing"
          },
          {
            "key": "c",
            "text": "Static analysis provides evidence to customers that the elements of the system that provide no outputs are fit for release"
          },
          {
            "key": "d",
            "text": "Reviews increase the quality of requirements specifications and lead to fewer changes being needed in derived work products"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. It is often possible to use dynamic testing to cause a test object to fail in ways that could never be achieved by the users, such as by using fault injection. However, if the failure can never occur with real end users, then identifying it is not especially valuable as testing is ultimately aimed at improving the work product for the end users. Spending time testing for failures that cannot occur with real users is not an efficient use of a tester’s time\nb) Is not correct. Static testing in the form of static analysis is used by developers to identify defects in their code earlier than can be achieved through dynamic testing. Note, however, that static testing (and static analysis) is used to detect defects, not failures, which are found by dynamic testing. Thus it is the use of the term ‘failures’ that makes this an incorrect option\nc) Is not correct. Static analysis directly detects defects in code, and this is normally information for the developer, not the customer.\nd) Is correct. Reviews are a form of static testing that can be applied from the very start of the software development lifecycle and are used to find defects that can be removed before subsequent development activities waste effort on faulty requirements. If the defects are not detected and removed early on, then when the defect is found in derived work products, such as the design and code, the requirements will need to be changed.",
        "rationaleImage": null
      },
      {
        "id": "B-2",
        "number": "2",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.2.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following statements about quality assurance (QA) and/or quality control (QC) is correct?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "QA is performed as part of testing"
          },
          {
            "key": "b",
            "text": "Testing is performed as part of QC"
          },
          {
            "key": "c",
            "text": "Testing is another term for QC"
          },
          {
            "key": "d",
            "text": "Testing is performed as part of QA"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects\nb) Is correct. QC aims to achieve appropriate levels of quality by focusing on identifying and correcting product defects. Testing is a significant part of QC and helps to uncover these defects\nc) Is not correct. Although testing is a significant part of QC and helps to uncover defects, other (non-testing) techniques utilized in QC include formal methods like model checking and proof of correctness, as well as simulation and prototyping\nd) Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects",
        "rationaleImage": null
      },
      {
        "id": "B-3",
        "number": "3",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.3.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "One of the ‘principles of testing’ states that exhaustive testing is impossible. Which of the following is an example of addressing this principle in practice?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Creating test cases that cover every possible specified output"
          },
          {
            "key": "b",
            "text": "Documenting all possible test input variations and prioritizing these based on importance"
          },
          {
            "key": "c",
            "text": "Starting testing as early as possible with reviews and other static testing approaches"
          },
          {
            "key": "d",
            "text": "Using equivalence partitioning and boundary value analysis to generate test cases"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "The ‘exhaustive testing is impossible’ principle is concerned with the fact that it is not feasible to test every possible variation of inputs in all different circumstances, except in trivial cases. Instead, testing utilizes test techniques, test case prioritization, and risk-based testing to sample from the set of possibilities and focus test efforts.\n\na) Is not correct. The principle states that it is not feasible to test everything except in trivial cases. Testing everything would require testing every possible variation of inputs in all different circumstances, which is generally infeasible as there will be a practically infinite number of possibilities. Testing every possible expected result will not address this problem as the relationship between inputs and expected results can be different for each test object. Sometimes there may be a practically infinite number of possible expected results (e.g., when there are several variables representing real numbers), whereas at other times there may be just two expected results, such as with a single variable that can be either true or false\nb) Is not correct. The principle states that it is not feasible to test every possible variation of inputs in all different circumstances. This is because for non-trivial systems there is a practically infinite number. Therefore, in practice, documenting all possible input variations would be impractical as it would take an infinite length of time\nc) Is not correct. Starting testing as early as possible with reviews and other static testing approaches will not address the problem of there being too many possible test cases. The ‘early testing saves time and money’ principle is concerned with fixing defects early on to prevent the occurrence of subsequent defects in derived work products, thereby reducing costs and the likelihood of failures\nd) Is correct. The use of equivalence partitioning and boundary value analysis to generate test cases is one way to address the principle as these test techniques provide a systematic way to derive a finite subset of all possible test cases",
        "rationaleImage": null
      },
      {
        "id": "B-4",
        "number": "4",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which test activity involves working with test data requirements, test conditions, test environment requirements and test cases?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test design"
          },
          {
            "key": "b",
            "text": "Test execution"
          },
          {
            "key": "c",
            "text": "Test analysis"
          },
          {
            "key": "d",
            "text": "Test implementation"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Test design involves using test conditions to create test cases and other necessary testware, such as test data requirements and test charters for exploratory testing. Test environment requirements are also specified, including the necessary infrastructure and tools\nb) Is not correct. Test execution involves executing test cases (as part of test procedures), however it does not directly cover the other testware mentioned in the question, such as test data requirements, test environment requirements and test conditions\nc) Is not correct. Test analysis is used to identify the features that require testing. The test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. While this activity involves working with test conditions, it does not cover the other testware mentioned in the question, such as test data requirements, test environment requirements and test cases\nd) Is not correct. Test implementation includes the generation of test procedures, such as manual and automated test scripts, which are created from test cases and may be assembled into test suites. Test procedures are prioritized and arranged in a test execution schedule. Test data is created, and the test environment built, and its set up verified. While this activity involves explicitly working with test cases, and may use test data requirements and test environment requirements to create test data and the test environment, it does not cover test conditions",
        "rationaleImage": null
      },
      {
        "id": "B-5",
        "number": "5",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.2",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to impact how testing is performed for a given test object?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The average level of experience of the organization’s marketing team"
          },
          {
            "key": "b",
            "text": "The knowledge of users that a new system is being developed for them"
          },
          {
            "key": "c",
            "text": "The number of years’ experience of the members of the test team"
          },
          {
            "key": "d",
            "text": "The end user’s organizational structure for a commercial music streaming application"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The organization’s marketing team is unlikely to perform much testing (although in some organizations they may be involved with acceptance testing), so their average level of experience (most of which would be in marketing) is not likely to impact how testing is performed for a given test object\nb) Is not correct. The level of knowledge of users that a new system is being built for them is unlikely to affect how testing is performed. Any user involvement that could affect how testing is performed is more likely to be as a result of decisions made by the testers, customer and project manager\nc) Is correct. The number of years’ experience of the members of the performance efficiency testing team will help to determine the capabilities and knowledge (e.g., of different tools and defect types) that the team members will apply when they are testing\nd) Is not correct. The organizational structure of the different end users (who may be varied) will change between users. So, it may not even be known when the application is being tested, and the end user’s organizational structure can thus have little effect on how the testing is performed",
        "rationaleImage": null
      },
      {
        "id": "B-6",
        "number": "6",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.4",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements is a CORRECT example of the value of traceability?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Traceability between the mitigated risks and test cases that passed provides a means of determining the level of residual risk"
          },
          {
            "key": "b",
            "text": "Traceability between user requirements and test results provides a means of measuring project progress against business goals"
          },
          {
            "key": "c",
            "text": "Traceability between testers and test cases that failed provides a means of determining the skill level of the testers"
          },
          {
            "key": "d",
            "text": "Traceability between the identified risks and written test conditions provides a means of determining which risks are worth testing"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Traceability between the mitigated risks and test cases that passed provides little information, because to be mitigated (by testing) the risks would need to have a corresponding test case that passed. To be able to assess residual risk, traceability between all risks and test results needs to be available, so that the risks that do not have a corresponding passing test can be identified as the residual risks\nb) Is correct. Traceability between user requirements and test results provides an indication of which user requirements have been tested and so provides a means of measuring project progress (in the context of testing) against business goals\nc) Is not correct. It is not clear that test cases that failed provide an indication of tester’s skills any more than test cases that passed. It would partly depend on the test objective (e.g., building confidence or causing failures). Also, such measurement of testers based on test cases that passed and failed can be counter-productive as it could cause the testers to optimize their testing based on that metric rather than the test objective\nd) Is not correct. Traceability between the identified risks and written test conditions provides a means of determining which further test conditions need to be written. Determining which risks are worth testing is part of risk management, and risk mitigation in particular",
        "rationaleImage": null
      },
      {
        "id": "B-7",
        "number": "7",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be an example of a tester using a generic skill when testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The tester’s deep knowledge of a variety of computer games meant that they got on well with one of the developers who was also into gaming"
          },
          {
            "key": "b",
            "text": "The tester was a former pilot and was better able to understand the acceptance criteria for the helicopter control system"
          },
          {
            "key": "c",
            "text": "The tester previously worked as a programmer and used their skills in this area to better communicate with the business analysts"
          },
          {
            "key": "d",
            "text": "The tester was very careful not to make mistakes when they methodically generated test cases prior to starting their exploratory testing session"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Strong communication skills, active listening, and teamwork abilities enable a tester to interact effectively with all stakeholders, however a deep knowledge of a variety of computer games that allowed them to get on well with one developer is not an example of a generic skill useful to testers\nb) Is correct. Domain knowledge that can be used to understand and communicate with end-users and business representatives is one of the generic skills required by testers. A tester with experience as a pilot would make them better able to appreciate the acceptance criteria for the helicopter control system\nc) Is not correct. Although programming skills could be considered as technical knowledge which can increase efficiency when utilizing some test tools, it is unlikely that these skills would improve their communication with business analysts\nd) Is not correct. Although thoroughness, attention to detail, curiosity, and a methodical approach to identifying hard-to-find defects are all useful generic skills for testers, it is doubtful they would be generating test cases prior to starting exploratory testing. This is because one of the main tenets of exploratory testing is that the test cases are generated during the testing, not scripted in advance",
        "rationaleImage": null
      },
      {
        "id": "B-8",
        "number": "8",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an advantage of the whole-team approach?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It allows team members to take on any role at any time"
          },
          {
            "key": "b",
            "text": "It only needs a single team to support the complete development project"
          },
          {
            "key": "c",
            "text": "It embeds business representatives alongside developers in the same team"
          },
          {
            "key": "d",
            "text": "It generates a team synergy that benefits the entire project"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, however that does not mean that team members can take on any role at any time. Typically, they only take on roles in which they are competent, and there is no suggestion that every team member can do every role\nb) Is not correct. The whole-team approach applies to how a single team (typically in Agile software development) works; it does not cover how multiple teams are supposed to work on larger projects, and it does not suggest that only one ‘whole’ team is needed for a complete project\nc) Is not correct. The whole-team approach does not expect every team member to be involved in every important decision. For instance, there is no need for the business representative (i.e., the Product Owner) to be involved in every technical decision that does not affect the business outcome and implementing such an approach would unnecessarily slow down the team’s progress\nd) Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a team synergy that benefits the entire project",
        "rationaleImage": null
      },
      {
        "id": "B-9",
        "number": "9",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about the chosen software development lifecycle is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "If agile software development is used, automation of system tests replaces the need for regression testing"
          },
          {
            "key": "b",
            "text": "If a sequential development model is used, then the dynamic testing is typically restricted to later in the lifecycle"
          },
          {
            "key": "c",
            "text": "If an iterative development model is used, then component testing is typically performed manually by developers"
          },
          {
            "key": "d",
            "text": "If an incremental development model is used, then static testing is done in early increments and dynamic testing in later increments"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. In agile software development, deliverables are produced in each iteration, and the frequent delivery of increments necessitates extensive regression testing. Although some (or all) of this regression testing may be automated, the regression testing (automated or not) cannot be replaced by automation of system tests\nb) Is correct. If a sequential development model is used, then early in the software development lifecycle no code is available for execution, and so during this time static testing (e.g., reviews) is performed. Later in the lifecycle, when code is available for execution, dynamic testing is possible. Note, however, that preparation for dynamic testing will often occur early in any software development lifecycle\nc) Is not correct. If an iterative development model, like agile software development, is used, then component tests may well be used for regression testing for each iteration. In which case, there is a strong argument for automating these component tests, which will have to be run frequently, and there is unlikely to be a strong argument for developers performing these component tests manually\nd) Is not correct. In most incremental development models, deliverables are produced in each increment, requiring both static testing and dynamic testing at all test levels for each increment delivered",
        "rationaleImage": null
      },
      {
        "id": "B-10",
        "number": "10",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.2",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a good testing practice that applies to all software development lifecycles?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Testers should review work products as part of the next development phase"
          },
          {
            "key": "b",
            "text": "Testers should review work products as soon as drafts are available"
          },
          {
            "key": "c",
            "text": "Testers should review work products before test analysis and test design begin"
          },
          {
            "key": "d",
            "text": "Testers should review work products immediately after they are published"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach. If they waited until the next development phase, then unnecessary development (and test) work could be started on unreviewed, flawed work products\nb) Is correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach\nc) Is not correct. Testers typically review work products that form the test basis as part of test analysis, not before test analysis and test design\nd) Is not correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach. Waiting until they are published means that any defects that could be found by tester’s review will be in the published document",
        "rationaleImage": null
      },
      {
        "id": "B-11",
        "number": "11",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.3",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an example of a test-first approach to development?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test-Driven Development"
          },
          {
            "key": "b",
            "text": "Coverage-Driven Development"
          },
          {
            "key": "c",
            "text": "Quality-Driven Development"
          },
          {
            "key": "d",
            "text": "Feature-Driven Development"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Test-Driven Development (TDD) is a well-known example of a test-first approach to development\nb) Is not correct. Coverage-Driven Development is not a correct example of a test-first approach to development\nc) Is not correct. Quality-Driven Development is not a correct example of a test-first approach to development\nd) Is not correct. Feature-Driven Development is not an example of a test-first approach to development, but is, instead, an agile software development methodology based around delivering features (as opposed to user stories in Scrum)",
        "rationaleImage": null
      },
      {
        "id": "B-12",
        "number": "12",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.4",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about DevOps is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "To speed up releases, continuous integration is used to encourage developers to submit code quickly without the need to complete component testing"
          },
          {
            "key": "b",
            "text": "To be able to update and release systems on a more frequent basis, many automated regression tests are required to reduce the risk of regression"
          },
          {
            "key": "c",
            "text": "To treat both developers and operations equally, the testers will allocate more effort to release testing by operations using a shift-right approach"
          },
          {
            "key": "d",
            "text": "To create increased synergy between testers, developers and operations, the testing must become fully automated with no manual testing"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests. This is largely provided through continuous integration, where the developers submit component (unit) tests with their new code, which must pass for the code to be admitted to the build. Therefore, developers do need to complete component testing\nb) Is correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests\nc) Is not correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests. Testers do not attempt to treat developers and operations equally by spending more time on release testing, although a shift-right approach to testing (testing in production) may well be used\nd) Is not correct. Automated processes like continuous integration/continuous delivery (CI/CD) in DevOps facilitate stable test environments and reduce the need for manual testing, however, there is a risk of overlooking the importance of manual testing, especially from a user's perspective",
        "rationaleImage": null
      },
      {
        "id": "B-13",
        "number": "13",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be performed as part of system testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Security testing of a credit management system by an independent test team"
          },
          {
            "key": "b",
            "text": "Testing the interface of a currency exchange system with an external banking system"
          },
          {
            "key": "c",
            "text": "Beta testing of a remote learning system by courseware developers"
          },
          {
            "key": "d",
            "text": "Testing interactions between the user interface and database of a human resources system"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. System testing examines the behavior and capabilities of the complete system and covers non-functional testing of quality characteristics, which includes security testing. This type of testing is often performed by an independent test team based on system specifications\nb) Is not correct. System integration testing examines the interfaces with other systems and external services\nc) Is not correct. Beta testing is a type of acceptance testing performed at an external site by roles outside the development organization\nd) Is not correct. Component integration testing involves testing the (interfaces and) interactions between components of a system, such as the user interface and database",
        "rationaleImage": null
      },
      {
        "id": "B-14",
        "number": "14",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.3",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Regression tests increase in number as the project progresses, whereas the number of confirmation tests decreases as the project progresses"
          },
          {
            "key": "b",
            "text": "Regression tests are created and run when the test object is fixed, whereas confirmation tests are run whenever the test object is enhanced"
          },
          {
            "key": "c",
            "text": "Regression testing is concerned with checking that the operational environment remains unchanged, whereas confirmation testing is concerned with testing changes to the test object"
          },
          {
            "key": "d",
            "text": "Regression testing is concerned with adverse effects in unchanged code, whereas confirmation testing is concerned with testing changed code"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Regression tests increase in number as the project progresses, as new regression tests are typically required as changes are made to the system. Similarly, the number of confirmation tests also typically increases as the project progresses as new confirmation tests are needed for each fix made to a system\nb) Is not correct. It is the other way round. Confirmation tests are created and run when the test object is fixed, and regression tests are (ideally) run whenever the test object is enhanced (changed)\nc) Is not correct. Confirmation testing verifies that a defect has been fixed correctly and so is concerned with testing changes to the test object. However, regression testing ensures that changes (including changes to the operational environment) do not have negative effects on unchanged software and so does not check that the operational environment remains unchanged\nd) Is correct. Regression testing ensures that changes do not have negative effects on unchanged software. Confirmation testing verifies that a defect has been fixed – and so is concerned with changed code",
        "rationaleImage": null
      },
      {
        "id": "B-15",
        "number": "15",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.1.3",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is an example of a defect that can be found by static testing but NOT by dynamic testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Lack of usability provided through the user interface"
          },
          {
            "key": "b",
            "text": "Code with no path that reaches it"
          },
          {
            "key": "c",
            "text": "Poor response times for most of the expected users"
          },
          {
            "key": "d",
            "text": "Required features that are not implemented in the code"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. A lack of usability provided through the user interface can be detected through a review using a suitable checklist, but the lack of usability can also be identified by getting several typical users to dynamically test the user interface and provide feedback on its usability\nb) Is correct. A code review can detect code that cannot be reached by any path, however dynamic tests can only exercise reachable code and cannot determine that code cannot be reached without running every possible combination of inputs and input states, which is impractical for real code\nc) Is not correct. Poor response times for most of the expected users are difficult to determine without executing the code (i.e., by static testing), so in this situation dynamic testing could find a defect, but static testing is unlikely to find it\nd) Is not correct. A review of the code by someone who is aware of the required features could detect that the required features had not been implemented in the code, and dynamic testing could also be used to determine that these required features had not been implemented",
        "rationaleImage": null
      },
      {
        "id": "B-16",
        "number": "16",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.1",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a benefit of early and frequent stakeholder feedback?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Managers are aware of which developers are less productive"
          },
          {
            "key": "b",
            "text": "It allows project managers to prioritize their stakeholder interactions"
          },
          {
            "key": "c",
            "text": "It facilitates early communication of potential quality issues"
          },
          {
            "key": "d",
            "text": "End users better understand why the delivery of the work product is delayed"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The feedback is from stakeholders (e.g., business representatives and end users), not from developers, so this feedback is not likely to inform managers which developers are more or less productive\nb) Is not correct. Early and frequent feedback from stakeholders is not used by project managers to prioritize how they interact with the different stakeholders\nc) Is correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial as it facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner\nd) Is not correct. Early and frequent feedback can prevent the development of a product that does not meet stakeholder needs, and results in costly rework and missed deadlines, so, ideally there should be no delay. Also, the feedback is from stakeholders (not to them), which includes the end users, so the end users providing feedback will not aid the end users’ understanding",
        "rationaleImage": null
      },
      {
        "id": "B-17",
        "number": "17",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.2",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following task descriptions:\n\n1. The quality characteristics to be evaluated and the exit criteria are selected\n2. Everyone has access to the work product\n3. Anomalies are identified in the work product\n4. Anomalies are discussed\n\nAnd the following review activities\n\nA. Individual review\nB. Review initiation\nC. Planning\nD. Communication and analysis\n\nWhich of the following BEST matches the task descriptions and activities?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1B, 2C, 3D, 4A"
          },
          {
            "key": "b",
            "text": "1B, 2D, 3C, 4A"
          },
          {
            "key": "c",
            "text": "1C, 2A, 3B, 4D"
          },
          {
            "key": "d",
            "text": "1C, 2B, 3A, 4D"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "Considering each of the listed task descriptions:\n1. The quality characteristics to be evaluated and the exit criteria are selected - (Planning (C): Defining the review scope, purpose, work product to be reviewed, quality characteristics to be evaluated, areas of focus, exit criteria, supporting information such as standards, effort, and timeframes.)\n2. Everyone has access to the work product - (Review initiation (B): Ensuring all participants have access to the work product and necessary resources, and clarifying their roles and responsibilities.)\n3. Anomalies are identified in the work product - (Individual review (A): Evaluating the work product's quality, identifying and logging anomalies, recommendations, and questions using review techniques like checklist-based reviewing and scenario-based reviewing.)\n4. Anomalies are analyzed and discussed - (Communication and analysis (D): Analyzing and discussing each anomaly, determining its status, ownership, and required actions, and making review decisions, normally in a meeting. This could include determining the need for a follow-up review.)\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct. The correct match is: 1C, 2B, 3A, 4D",
        "rationaleImage": null
      },
      {
        "id": "B-18",
        "number": "18",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.3",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Given the following roles in reviews:\n\n1. Scribe\n2. Review leader\n3. Facilitator\n4. Manager\n\nAnd the following responsibilities in reviews:\n\nA. Ensures the effective running of review meetings and the setting up a safe review environment\nB. Records review information, such as decisions and new anomalies found during the review meeting\nC. Decides what is to be reviewed and provides resources, such as staff and time for the review\nD. Takes overall responsibility for the review such as organizing when and where the review will take place\n\nWhich of the following BEST matches the roles and responsibilities?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1A, 2B, 3D, 4C"
          },
          {
            "key": "b",
            "text": "1A, 2C, 3B, 4D"
          },
          {
            "key": "c",
            "text": "1B, 2D, 3A, 4C"
          },
          {
            "key": "d",
            "text": "1B, 2D, 3C, 4A"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Considering each of the listed roles:\n1. Scribe (or Recorder) - responsible for gathering feedback from reviewers and documenting review information, such as decisions made, and any new anomalies identified during the review meeting. (Records review information, such as decisions and new anomalies found during the review meeting - B)\n2. Review Leader - responsible for overseeing the review process, such as selecting the review team members, scheduling review meetings, and ensuring that the review is completed successfully. (Takes overall responsibility for the review such as organizing when and where the review will take place - D)\n3. Facilitator (or Moderator) - responsible for ensuring that the review meetings run effectively, including managing time, mediating discussions, and creating a safe environment where everyone can voice their opinions freely. (Ensures the effective running of review meetings and the setting up of a safe review environment - A)\n4. Manager - responsible for deciding what needs to be reviewed and allocating resources, such as staff and time, for the review. (Decides what is to be reviewed and provides resources, such as staff and time for the review - C)\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct. The correct match is: 1B, 2D, 3A, 4C\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "B-19",
        "number": "19",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.1.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements BEST describes the difference between decision table testing and branch testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "In decision table testing, the test cases are derived from the decision statements in the code. In branch testing, the test cases are derived from knowledge of the control flow of the test object."
          },
          {
            "key": "b",
            "text": "In decision table testing, the test cases are derived from the specification that describes the business logic. In branch testing the test cases are based on anticipation of potential defects in the source code."
          },
          {
            "key": "c",
            "text": "In decision table testing, the test cases are derived from knowledge of the control flow of the test object. In branch testing, test cases are derived from the specification that describes the business logic."
          },
          {
            "key": "d",
            "text": "In decision table testing, the test cases are independent of how the software is implemented. In branch testing, test cases can be created only after the design or implementation of the code."
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Decision table testing is a black-box test technique, not a white-box test technique – the test cases are not based on the decisions in the source code. In branch testing, the test cases are derived from knowledge of the control flow of the test object\nb) Is not correct. Anticipation of potential defects is used in error guessing (an experience-based test technique), not in branch testing (a white-box test technique). In decision table testing, the test cases are derived from the specification that describes the business logic\nc) Is not correct. If a test case is based on the knowledge of the control flow of the test object, it is a white-box test technique. Decision table testing is typically based on an analysis of business logic, so it is a black-box test technique. In branch testing, test cases are not derived from the specification – this would make it a black-box test technique. Branch testing is a white-box test technique, where test cases are derived based on the source code structure\nd) Is correct. Decision table testing is a black-box test technique, so it is based on an analysis of the specified behavior of the test object without reference to its internal structure. Therefore, the test cases are independent of how the software is implemented. Branch testing is a white-box test technique, so test cases are based on an analysis of the test object’s internal structure and processing. As the test cases are dependent on how the software is designed and coded, they can only be created after the design or implementation of the test object",
        "rationaleImage": null
      },
      {
        "id": "B-20",
        "number": "20",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.1",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Customers of the TestWash car wash chain have cards with a record of the number of washes they have bought so far. The initial value is 0. After entering the car wash, the system increases the number on the card by one. This value represents the number of the current wash. Based on this number the system decides what discount the customer is entitled to.\n\nFor every tenth wash the system gives a 10% discount, and for every twentieth wash, the system gives a further 40% discount (i.e., a 50% discount in total).\n\nWhich of the following sets of input data (understood as the numbers of the current wash) achieves the highest equivalence partition coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "19, 20, 30"
          },
          {
            "key": "b",
            "text": "11, 12, 20"
          },
          {
            "key": "c",
            "text": "1, 10, 50"
          },
          {
            "key": "d",
            "text": "10, 29, 30, 31"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. 19 covers the “no discount” partition, 20 covers the “50% discount” partition, and 30 covers the “10% discount” partition. These three values cover all three of the valid equivalence partitions\nb) Is not correct. 11 and 12 cover the “no discount” partition, while 20 covers the “50% discount” partition, so covering two of the three valid equivalence partitions\nc) Is not correct. 1 covers the “no discount” partition, while 10 and 50 cover the “10% discount” partition. The “50% discount” partition is not covered, so overall two of the three valid equivalence partitions are covered\nd) Is not correct. 29 and 31 cover the “no discount” partition, while 10 and 30 cover the “10% discount” partition. The “50% discount” partition is not covered, so overall two of the three valid equivalence partitions are covered",
        "rationaleImage": null
      },
      {
        "id": "B-21",
        "number": "21",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.2",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a form that verifies the correctness of the length of the password given as input. The form accepts a password with the correct length and rejects a password that is too short or too long. The password length is correct if it has between 6 and 12 characters inclusive. Otherwise, it is considered incorrect.\n\nAt first, the form is empty (password length = 0). You apply boundary value analysis to the “password length” variable.\n\nYour set of test cases achieves 100% 2-value boundary value coverage. The team decided that due to the high risk of this component, test cases should be added to ensure 100% 3-value boundary value coverage.\n\nWhich additional password lengths should be tested to achieve this?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "4, 5, 13, 14"
          },
          {
            "key": "b",
            "text": "7, 11"
          },
          {
            "key": "c",
            "text": "1, 5, 13"
          },
          {
            "key": "d",
            "text": "1, 4, 7, 11, 14"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "The domain for the password length has three equivalence partitions:\n• passwords too short {0, 1, …, 4, 5}\n• passwords OK {6, 7, …, 11, 12}\n• passwords too long {13, 14, …}\n\nTo achieve full coverage for 3-value BVA we need to test the following values:\n0, 1, 4, 5, 6, 7, 11, 12, 13, 14.\n\nSince 2-value BVA is already covered, this means that we have already tested the passwords of length:\n0, 5, 6, 12 and 13.\n\nThis means that the additional lengths that need to be covered to move from 2-value to 3-value are:\n1, 4, 7, 11 and 14.\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct",
        "rationaleImage": null
      },
      {
        "id": "B-22",
        "number": "22",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "The following decision table contains the rules for determining the risk of atherosclerosis.\n\n| | Rule 1 | Rule 2 | Rule 3 | Rule 4 | Rule 5 |\n| --- | --- | --- | --- | --- | --- |\n| **Conditions** | | | | | |\n| Cholesterol (mg/dl) | ≤124 | ≤ 124 | 125 – 200 | 125 – 200 | ≥ 201 |\n| Blood pressure (mm Hg) | ≤ 140 | > 140 | ≤ 140 | > 140 | – |\n| **Action** | | | | | |\n| Risk level | very low | low | medium | high | very high |\n\nYou designed the test cases with the following input data:\n\nTC1: Cholesterol = 125 mg/dl, Blood pressure = 141 mm Hg\nTC2: Cholesterol = 200 mg/dl, Blood pressure = 201 mm Hg\nTC3: Cholesterol = 124 mg/dl, Blood pressure = 201 mm Hg\nTC4: Cholesterol = 109 mg/dl, Blood pressure = 200 mm Hg\nTC5: Cholesterol = 201 mg/dl, Blood pressure = 140 mm Hg\n\nWhat is the decision table coverage achieved by these test cases?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "40%"
          },
          {
            "key": "b",
            "text": "60%"
          },
          {
            "key": "c",
            "text": "80%"
          },
          {
            "key": "d",
            "text": "100%"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "There are five columns in the decision table. Each test case covers one of them.\nTC1 and TC2 both cover Rule 4\nTC3 and TC4 both cover Rule 2\nTC5 covers Rule 5\n\nSo, these five test cases cover three out of five columns, achieving a coverage of (3/5)*100% = 60%. Therefore, option b) is the CORRECT option.\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "B-23",
        "number": "23",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.4",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "A storage system can store up to three elements and is modeled by the following state transition diagram. The variable N represents the number of currently stored elements.\n\nWhich of the following test cases, represented as sequences of events, achieves the highest level of valid transitions coverage?",
        "image": "assets/diagrams/set_b_q_194.png",
        "options": [
          {
            "key": "a",
            "text": "Add, Remove, Add, Add, Add"
          },
          {
            "key": "b",
            "text": "Add, Add, Add, Add, Remove, Remove"
          },
          {
            "key": "c",
            "text": "Add, Add, Add, Remove, Remove"
          },
          {
            "key": "d",
            "text": "Add, Add, Add, Remove, Add"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Let us refer to the transitions with E1, …, E5 as in the picture. The variable N denotes the number of elements currently stored. Each “Add” event increases it by 1, and each “Remove” event decreases it by 1. Notice, that when the “Add” event occurs while being in the NOT FULL state, the state changes to FULL only if N=2. If N<2, the system stays in the NOT FULL state. If N=0, no “Remove” action is possible. Similarly, if N=3, no “Add” action is possible.\n\nTest a) can be written as E1, E3, E3, E2, E4 (so covers 4 out of 5 valid transitions, achieving 80% valid transitions coverage).\nTest b) is infeasible, because after the first three “Add” actions the system is in the FULL state and there is no valid transition going from FULL triggered by the “Add” event. After the first three transitions only 60% of valid transitions coverage is achieved.\nTest c) can be written as E1, E2, E4, E5, E3 (so covers 5 out of 5 valid transitions, achieving 100% valid transitions coverage).\nTest d) can be written as E1, E2, E4, E5, E4 (so covers 4 out of 5 valid transitions, achieving 80% valid transitions coverage).\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct\nd) Is not correct",
        "rationaleImage": "assets/diagrams/set_b_a_301.png"
      },
      {
        "id": "B-24",
        "number": "24",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You run two test cases, T1 and T2, on the same code. Test T1 achieved 40% statement coverage and test T2 achieved 65% statement coverage.\n\nWhich of the following sentences must be necessarily true?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The test suite composed of tests T1 and T2 achieves 105% statement coverage"
          },
          {
            "key": "b",
            "text": "There exists at least one statement that must have been executed by both T1 and T2"
          },
          {
            "key": "c",
            "text": "At least 5% of the statements in the code that was tested are non-executable"
          },
          {
            "key": "d",
            "text": "The test suite composed of tests T1 and T2 achieves full branch coverage"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Coverage is always defined as the percentage of the covered elements. Therefore, it cannot exceed 100%\nb) Is correct. If the statements executed by T1 and T2 were disjoint, the coverage of the test suite {T1, T2} would be 105%, which is impossible (see answer a). Therefore, at least 5% of executable statements must have been executed by both T1 and T2\nc) Is not correct. Statement coverage does not tell us anything about the number of non-executable statements in the code\nd) Is not correct. Even if a test suite achieves full statement coverage, this does not imply achieving full branch coverage",
        "rationaleImage": null
      },
      {
        "id": "B-25",
        "number": "25",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Let the branch coverage metric be defined as BCov = (X / Y) * 100%.\n\nWhat do X and Y represent in this formula?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "X = number of decision outcomes exercised by the test cases\nY = total number of decision outcomes in the code"
          },
          {
            "key": "b",
            "text": "X = number of conditional branches exercised by the test cases\nY = total number of branches in the code"
          },
          {
            "key": "c",
            "text": "X = number of branches exercised by the test cases\nY = total number of branches in the code"
          },
          {
            "key": "d",
            "text": "X = number of conditional branches exercised by the test cases\nY = total number of decision outcomes in the code"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Branch testing is a white-box test technique in which the coverage items are branches. A branch is a transfer of control between two nodes in the control flow graph, which shows the possible sequences in which source code statements are executed in the test object. Each transfer of control can be either unconditional (i.e., straight-line code) or conditional (i.e., a decision outcome). Coverage is measured as the number of branches exercised by the test cases divided by the total number of branches, and is expressed as a percentage.\n\nThus:\na) Is not correct. A decision outcome is a conditional branch. For branch testing, X counts not only conditional, but also unconditional branches\nb) Is not correct. Branch coverage counts not only conditional, but also unconditional branches\nc) Is correct. Branch coverage is measured as the number of branches exercised by the test cases divided by the total number of branches, and is expressed as a percentage\nd) Is not correct. Both X and Y count only conditional branches and do not take into account the unconditional branches",
        "rationaleImage": null
      },
      {
        "id": "B-26",
        "number": "26",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which TWO of the following statements provide the BEST rationale for using exploratory testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Testers have not been allocated enough time for test design and test execution"
          },
          {
            "key": "b",
            "text": "The existing test strategy requires that testers use formal, black-box test techniques"
          },
          {
            "key": "c",
            "text": "The specification is written in a formal language that can be processed by a tool"
          },
          {
            "key": "d",
            "text": "Testers are the members of an agile team and have good programming skills"
          },
          {
            "key": "e",
            "text": "Testers are experienced in the business domain and have good analytical skills"
          }
        ],
        "correctAnswers": [
          "a",
          "e"
        ],
        "rationale": "Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing. Exploratory testing is also useful to complement other more formal test techniques. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness.\n\nThus:\na) Is correct. Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing\nb) Is not correct. Exploratory testing is not a black-box test technique\nc) Is not correct. Exploratory testing is useful when the specifications are poorly written\nd) Is not correct. Programming skills have nothing to do with exploratory testing in principle\ne) Is correct. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness",
        "rationaleImage": null
      },
      {
        "id": "B-27",
        "number": "27",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST fits as an element of the checklist used in checklist-based testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "“The developer made an error when implementing the code”"
          },
          {
            "key": "b",
            "text": "“The achieved statement coverage exceeds 85%”"
          },
          {
            "key": "c",
            "text": "“The program works correctly regarding functional and non-functional requirements”"
          },
          {
            "key": "d",
            "text": "“The error messages are written in language that the user can understand”"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Checklists should contain test conditions to be verified. This is an example of an error, not a test condition; even if the tester was able to deduce some potential test conditions from the examples of errors, this error description is too general\nb) Is not correct. Checklists should not contain items that are better suited as exit criteria. This is an example of an exit criterion\nc) Is not correct. Checklists should not contain items that are too general. This is a very general item, which practically describes a test objective\nd) Is correct. This is an example of a test condition that can be checked by a human",
        "rationaleImage": null
      },
      {
        "id": "B-28",
        "number": "28",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Consider the following acceptance criteria for a user story written from the perspective of an online store owner.\n\nGiven that the user is logged in and on the homepage,\nWhen the user clicks on the \"Add Item\" button,\nThen the \"Create Item\" form should appear,\nAnd the user should be able to input a name and price for the new item.\n\nIn what format is this acceptance criteria written?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Rule-oriented"
          },
          {
            "key": "b",
            "text": "Scenario-oriented"
          },
          {
            "key": "c",
            "text": "Product-oriented"
          },
          {
            "key": "d",
            "text": "Process-oriented"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The rule-oriented format includes formats like bullet point verification lists or tabulated forms of input-output mappings, explicitly showing the rules to be followed. Given/When/Then is a scenario-oriented format because it describes a scenario to be verified\nb) Is correct. This is a Given/When/Then format, which is scenario-oriented\nc) Is not correct. There is no \"product-oriented\" format of acceptance criteria\nd) Is not correct. There is no \"process-oriented\" format of acceptance criteria",
        "rationaleImage": null
      },
      {
        "id": "B-29",
        "number": "29",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Your team analyzes the following user story in order to define the acceptance criteria:\n\nAs a registered customer, I want to be able to view my previous orders on the company's website, so that I can keep track of my purchases.\n\nWhich of the following test cases will NOT be relevant for this user story?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Input: the customer logs into their account on the website and clicks the “see order history” button\nExpected result: the system shows a list of all the customer’s previous orders, including the date, order number, and total cost"
          },
          {
            "key": "b",
            "text": "Input: the customer clicks on an order from the order list\nExpected result: the system displays the individual items purchased, along with their prices and quantities"
          },
          {
            "key": "c",
            "text": "Input: the customer clicks “Sort ascending” button on the order history screen\nExpected result: the system shows the order history sorted by order number in ascending order"
          },
          {
            "key": "d",
            "text": "Input: an unregistered customer registers as a new customer with a valid e-mail address that does not already exist in the customer database\nExpected result: the system accepts the registration and creates the account"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The test case is related to viewing previous orders in the order history\nb) Is not correct. The test case is related to viewing previous orders\nc) Is not correct. The test case is related to viewing previous orders in the order history\nd) Is correct. The test case is related to the registration process, which is not discussed in the user story. The user story is about viewing previous orders",
        "rationaleImage": null
      },
      {
        "id": "B-30",
        "number": "30",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Your team follows the process that uses the DevOps delivery pipeline. The first three steps of this process are:\n\n(1) Code development\n(2) Submit code into a version control system and merge it into the “test” branch\n(3) Perform component testing for the submitted code\n\nWhich of the following is BEST suited to be the entry criterion for step (2) of this pipeline?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Static analysis returns no high severity warnings for the submitted code"
          },
          {
            "key": "b",
            "text": "System version control reports no conflicts when merging code into the “test” branch"
          },
          {
            "key": "c",
            "text": "Component tests are compiled and ready to be executed"
          },
          {
            "key": "d",
            "text": "Statement coverage is at least 80%"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. This is something that can (and should) be checked before the code is submitted to version control\nb) Is not correct. This is something that can be checked after step (2) is performed, because merge conflict reporting can be done after the code is submitted and merged\nc) Is not correct. This fits better as the entry criterion for step (3)\nd) Is not correct. This fits better as the exit criterion for step (3)",
        "rationaleImage": null
      },
      {
        "id": "B-31",
        "number": "31",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.4",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You want to estimate the test effort for the new project using estimation based on ratios. You calculate the test-to-development effort ratio using averaged data for both development effort and test effort from four historical projects similar to the new one. The table shows this historical data.\n\n| Project | Development effort ($) | Test effort ($) |\n| --- | --- | --- |\n| P1 | 800,000 | 40,000 |\n| P2 | 1,200,000 | 130,000 |\n| P3 | 600,000 | 70,000 |\n| P4 | 1,000,000 | 120,000 |\n\nThe estimated development effort for the new project is $800,000. What is your estimate of the test effort in this project?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "$40,000"
          },
          {
            "key": "b",
            "text": "$80,000"
          },
          {
            "key": "c",
            "text": "$81,250"
          },
          {
            "key": "d",
            "text": "$82,500"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "The average development effort is $900,000 and the average test effort is $90,000 (calculated from the four projects).\nThe average test-to-development effort ratio is 1:10 ($90,000 : $900,000), which means that historically, on average, the test effort is 10% of the development effort.\nSo if the development effort is estimated to be $800,000, the estimated test effort is estimated as:\n10% * $800,000 = 0.1 * $800,000 = $80,000.\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "B-32",
        "number": "32",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.5",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a web application that allows users to SEARCH for products, VIEW product details, ADD products to a shopping cart, and place an ORDER.\n\nYou have prepared the following seven test cases, all of which you want to execute. The tests should be executed in the best order, based on test priority.\n\n| | Test | Priority (1 = higher priority) |\n| --- | --- | --- |\n| TC1 | SEARCH for product A | 4 |\n| TC2 | SEARCH for product B | 4 |\n| TC3 | VIEW product A details | 3 |\n| TC4 | VIEW product B details | 2 |\n| TC5 | ADD product A to a shopping cart | 3 |\n| TC6 | ADD product B to a shopping cart | 1 |\n| TC7 | place an ORDER | 5 |\n\nYou also identified the following logical dependencies between test cases:\n• SEARCH functionality must be tested before VIEW functionality can be tested.\n• VIEW functionality must be tested before ADD functionality.\n• ADD functionality must be tested before ORDER functionality.\n\nWhich test case should be executed as the fourth one?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "TC3"
          },
          {
            "key": "b",
            "text": "TC1"
          },
          {
            "key": "c",
            "text": "TC7"
          },
          {
            "key": "d",
            "text": "TC2"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "The logical dependencies mean that for each product you have to run SEARCH → VIEW → ADD before running ORDER. You can add more products (using the same flow), before you run ORDER.\nBased on this, TC1 or TC2 must be executed first, otherwise no progress can be made.\nThe first priority should be given to VIEW and ADD product B, as its test cases (TC6, TC4) are assigned with higher priority.\nSo, the first 3 tests to execute are TC2 -> TC4 -> TC6\nNow we need to consider whether to run TC7 and then the entire flow for product A or run the TCs for product A first. If TC7 has lower priority than the other tests, they should be tested first.\nTherefore, the entire flow should be:\nTC2 -> TC4 -> TC6 -> TC1 -> TC3 -> TC5 -> TC7\n\na) Is not correct. TC1 must be executed before TC3\nb) Is correct\nc) Is not correct. As shown above, TC7 is the last to be executed.\nd) Is not correct. Product B must be executed before product A",
        "rationaleImage": null
      },
      {
        "id": "B-33",
        "number": "33",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.7",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "According to the testing quadrants model, which of the following falls into quadrant Q1 (“technology facing” and “support the team”)?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Usability testing"
          },
          {
            "key": "b",
            "text": "Functional testing"
          },
          {
            "key": "c",
            "text": "User acceptance testing"
          },
          {
            "key": "d",
            "text": "Component integration testing"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Usability testing is business facing testing that critiques the product (Q3)\nb) Is not correct. Functional testing is business facing testing (Q2)\nc) Is not correct. User acceptance testing is business facing testing that critiques the product (Q3)\nd) Is correct. Component integration testing is technology facing testing that supports the team (guides the development) (Q1)",
        "rationaleImage": null
      },
      {
        "id": "B-34",
        "number": "34",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.2.4",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following risks:\n\n1. Ineffective loop implementation causes long system responses\n2. Consumers change their preferences\n3. Flooding of the server room\n4. Patients above a certain age receive inaccurate reports\n\nAnd the following mitigation activities:\n\nA. Risk acceptance\nB. Testing for performance efficiency\nC. Using boundary value analysis as the test technique\nD. Risk transfer\n\nWhich of the following BEST matches the risks with the mitigation activities?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1C, 2D, 3A, 4B"
          },
          {
            "key": "b",
            "text": "1B, 2D, 3A, 4C"
          },
          {
            "key": "c",
            "text": "1B, 2A, 3D, 4C"
          },
          {
            "key": "d",
            "text": "1C, 2A, 3D, 4B"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Considering each of the listed risks and their mitigations:\n1. Long system responses (1) can be tested in performance testing (B)\n2. Changes in consumers’ preferences (2) are usually out of our control, so usually we accept this risk (A)\n3. Flooding of the server room (3) can cause significant loss, so we should transfer the risk, e.g., by buying an insurance policy (D)\n4. That patients above a certain age receive inaccurate reports (4) suggests a potential boundary problem, which can be effectively detected with test techniques like BVA (C)\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct. The correct combinations of risk and mitigation are: 1B, 2A, 3D and 4C\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "B-35",
        "number": "35",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.3.1",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a product quality metric?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Mean time to failure"
          },
          {
            "key": "b",
            "text": "Number of defects found"
          },
          {
            "key": "c",
            "text": "Requirements coverage"
          },
          {
            "key": "d",
            "text": "Defect detection percentage"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Product quality metrics measure quality characteristics. Mean time to failure measures maturity, so it is a product quality metric\nb) Is not correct. This is an example of a defect metric, not a product quality metric\nc) Is not correct. This is an example of a coverage metric, not a product quality metric\nd) Is not correct. This is an example of a defect metric, not a product quality metric",
        "rationaleImage": null
      },
      {
        "id": "B-36",
        "number": "36",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.3.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You are a member of a test team located in North America, developing a product for a client located in Europe. The team is agile and follows the DevOps approach and uses a continuous integration/continuous delivery pipeline.\n\nWhich of the following is the LEAST effective way to communicate test progress to the customer?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Face-to-face"
          },
          {
            "key": "b",
            "text": "Dashboards"
          },
          {
            "key": "c",
            "text": "Email"
          },
          {
            "key": "d",
            "text": "Video conferencing"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The client is in a different location and time zone, so it may be difficult to communicate face-to-face\nb) Is not correct. Dashboards are usually available to any user at any time, so the difference in time zones will not be as much of a hindrance to communication as verbal, face-to-face communication\nc) Is not correct. Although the time difference between Europe and America is several hours, and this may cause some inconvenience, it's certainly not as great as with communicating face-to-face\nd) Is not correct. Video conferencing tools are a convenient means of communication. Although communication between Europe and America during working hours usually requires one party to connect in the very early or very late hours, this is not as much of an inconvenience as verbal, face-to-face communication",
        "rationaleImage": null
      },
      {
        "id": "B-37",
        "number": "37",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.4.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describes an example of how configuration management (CM) supports testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Having the version number of the environment, the CM tool can retrieve the version numbers of libraries, stubs and drivers used in that environment"
          },
          {
            "key": "b",
            "text": "Having a record of the values of the inputs, the CM tool can execute the test cases for these configurations and calculate the coverage"
          },
          {
            "key": "c",
            "text": "Having data about the date of purchase of a software license, the CM tool automatically generates information about the fact that the product license is coming to an end"
          },
          {
            "key": "d",
            "text": "Having the version number of the test case, the CM tool can automatically generate test data for this test case"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. For a complex configuration item (e.g., a test environment), configuration management (CM) records the items it consists of, their relationships, and versions\nb) Is not correct. CM tools do not execute test cases and do not calculate coverage\nc) Is not correct. A CM tool is not a licensed management tool\nd) Is not correct. CM tools do not generate test data",
        "rationaleImage": null
      },
      {
        "id": "B-38",
        "number": "38",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.5.1",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a sort function that gets a set of numbers as input and returns the same set of numbers sorted in ascending order. The log from the test execution looks as follows.\n\n```\nEnvironment configuration: sort function build 2.002.2182, test case set: TCS-3, # of TCs: 5\nTest run ID: 736\nStart 12:43:21.003\n12:43:21.003 Execution of TC1. Input: 3.              Output: 3.        Result: passed\n12:43:21.003 Execution of TC2. Input: 3 11 6 5.       Output: 3 5 6 11. Result: passed\n12:43:21.004 Execution of TC3. Input: 8 7 3 7 1.      Output: 1 3 7 8.  Result: failed\n12:43:21.005 Execution of TC4. Input: -2 -2 -2 -3 -3. Output: -3 -2.    Result: failed\n12:43:21.005 Execution of TC5. Input: 0 -2 0 3 4 4.   Output: -2 0 3 4. Result: failed\nEnd 12:43:21.005\nTotal time of test cycle: 0:00:00.002\n```\n\nWhich of the following provides the BEST description of the failure that can be used in a defect report?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The system fails to sort several sets of numbers. Reference: TC3, TC4, TC5."
          },
          {
            "key": "b",
            "text": "The system seems to disregard duplicates while sorting. Reference: TC3, TC4, TC5."
          },
          {
            "key": "c",
            "text": "The system fails to sort negative numbers. Reference: TC4, TC5."
          },
          {
            "key": "d",
            "text": "TC3, TC4 and TC5 have defects (duplicate input data) and should be corrected."
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. While the sentence is true, it does not provide much value for the developer\nb) Is correct. From the test results it seems that the system ignores duplicates and sorts the list disregarding the repetitions. This is probably the cause of failures in TC3, TC4, TC5. Such information may help the developer to find the defect and fix it more efficiently\nc) Is not correct. The system does not fail in sorting negative numbers. The problem is rather in disregarding duplicates\nd) Is not correct. The test cases TC3, TC4 and TC5 fail, but we aren’t aware that the test cases have any defects",
        "rationaleImage": null
      },
      {
        "id": "B-39",
        "number": "39",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.1.1",
        "chapter": 6,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following descriptions:\n\n1. Support workflow tracking\n2. Facilitate communication\n3. Virtual machines\n4. Support reviews\n\nAnd the following test tool categories:\n\nA. Static testing tools\nB. Tools supporting scalability and deployment standardization\nC. DevOps tools\nD. Collaboration tools\n\nWhich of the following BEST matches the descriptions and categories?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1A, 2B, 3C, 4D"
          },
          {
            "key": "b",
            "text": "1B, 2D, 3C, 4A"
          },
          {
            "key": "c",
            "text": "1C, 2D, 3B, 4A"
          },
          {
            "key": "d",
            "text": "1D, 2C, 3A, 4B"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Considering each of the listed tool categories and their descriptions:\nA. Static testing tools – support the tester in performing reviews and static analysis (4)\nB. Tools supporting scalability and deployment standardization – For example, virtual machines, containerization tools (3)\nC. DevOps tools – support the DevOps delivery pipeline, workflow tracking, automated build process(es), continuous integration/continuous delivery (CI/CD) (1)\nD. Collaboration tools – facilitate communication (2)\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct. The correct match is: 1C, 2D, 3B, 4A\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "B-40",
        "number": "40",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.2.1",
        "chapter": 6,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be a benefit of test automation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "It provides coverage measures that are too complicated for humans to derive"
          },
          {
            "key": "b",
            "text": "It shares responsibility for the testing with the tool vendor"
          },
          {
            "key": "c",
            "text": "It removes the need for critical thinking when analyzing test results"
          },
          {
            "key": "d",
            "text": "It generates test cases from an analysis of the program code"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Test automation can provide measures that are too complicated for humans to derive, such as white-box testing coverage measures for all but the most trivial code\nb) Is not correct. By using test tools, the responsibility for the testing is NOT shared with the tool vendor as the vendor is not involved in the testing, and it is the tester’s responsibility. The only possible responsibility that could be assigned to the tool vendor is if the tool fails to work as expected and provides incorrect test results\nc) Is not correct. Testers still need to apply critical thinking when analyzing anomalies in the test results to determine their likely cause\nd) Is not correct. Neither testers nor tools can generate test cases simply from an analysis of the program code as the code is the implementation and provides no information on the expected results, which will need to come from another part of the test basis, such as the design specification",
        "rationaleImage": null
      }
    ]
  },
  {
    "setId": "C",
    "title": "Sample Exam Set C",
    "version": "1.6",
    "releaseDate": "March 25, 2025",
    "syllabusVersion": "4.0",
    "source": "ISTQB® Certified Tester Foundation Level (CTFL) v4.0 Sample Exam Set C v1.6",
    "questions": [
      {
        "id": "C-1",
        "number": "1",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.1.1",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a typical test objective?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Validating that documented requirements are met"
          },
          {
            "key": "b",
            "text": "Causing failures and identifying defects"
          },
          {
            "key": "c",
            "text": "Initiating errors and identifying root causes"
          },
          {
            "key": "d",
            "text": "Verifying the test object meets user expectations"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Validating that documented requirements are met is incorrect as validation is concerned with meeting user requirements and expectations, while verification is concerned with meeting specified requirements, so this would be correct if we replaced ‘validating’ with ‘verifying’\nb) Is correct. Causing failures and identifying defects is probably the most common objective of dynamic testing\nc) Is not correct. Initiating errors and identifying root causes is incorrect because testers do not initiate errors, they try to cause failures. Errors are typically made by developers (and cannot really be initiated) and result in defects, which testers attempt to identify either directly through static testing or indirectly through failures with dynamic testing. Identifying root causes is useful but is part of debugging, which is a separate activity from testing\nd) Is not correct. Verifying the test object meets user expectations is incorrect as verification is concerned with checking specified (documented) requirements are met, while validation is concerned with meeting user requirements and expectations, so this would be correct if we replaced ‘verifying’ with ‘validating’",
        "rationaleImage": null
      },
      {
        "id": "C-2",
        "number": "2",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.1.2",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements BEST describes the difference between testing and debugging?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Testing causes failures while debugging fixes failures"
          },
          {
            "key": "b",
            "text": "Testing is a negative activity while debugging is a positive activity"
          },
          {
            "key": "c",
            "text": "Testing determines that defects exist while debugging removes defects"
          },
          {
            "key": "d",
            "text": "Testing finds the cause of defects while debugging fixes the cause of defects"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Dynamic testing does cause failures (from which defects can then be located and fixed). However, debugging is concerned with locating defects and fixing these defects. Therefore, debugging does not fix failures\nb) Is not correct. Both testing and debugging contribute to improving the quality of the test object, so both should be considered positively. Debugging is generally considered to be a positive activity as it is fixing something. Dynamic testing does involve intentionally causing the test object to fail, which is why some people consider it a negative activity, but that is a very narrow view (and not one typically held by testers). Both positive and negative test cases are possible. Positive test cases check that the test object correctly performs what it is supposed to do, while negative testing checks that the test object does not do what it is not supposed to do\nc) Is correct. Testing determines that defects exist either directly through observation of the defect in reviews (or by a tool in static analysis), or indirectly by causing a failure in dynamic testing. Debugging is a separate activity from testing (normally performed by developers) and is concerned with locating defects (only for dynamic testing) and fixing the defects\nd) Is not correct. The causes of defects are typically human errors. Testing finds defects either directly through static testing, or indirectly by causing failures in dynamic testing, and debugging fixes defects. So, testing does not find the cause of defects and debugging does not fix the causes of defects",
        "rationaleImage": null
      },
      {
        "id": "C-3",
        "number": "3",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.3.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "The ‘absence-of-defects fallacy’ is one of the principles of testing. Which of the following is an example of addressing this principle in practice?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Explaining that it is not possible for testing to show the absence of defects"
          },
          {
            "key": "b",
            "text": "Supporting the end users to perform acceptance testing"
          },
          {
            "key": "c",
            "text": "Ensuring that no implementation defects remain in the delivered system"
          },
          {
            "key": "d",
            "text": "Modifying tests that cause no failures to ensure few defects remain"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "The ‘absence-of-defects fallacy’ is concerned with the idea that ensuring correctness in accordance with the requirements (i.e., verifying the absence of implementation defects) does not guarantee user satisfaction with the system. To address this it is also necessary to validate that the system meets users' needs and expectations, fulfills business objectives, and outperforms competing systems.\n\na) Is not correct. The ‘testing shows the presence, not the absence of defects’ principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects and, therefore, guarantee its correctness. Therefore, explaining that it is not possible for testing to show the absence of defects would partially address this principle, not the ‘absence-of-defects’ fallacy\nb) Is correct. By supporting the end user to perform acceptance testing it should be possible to validate that the system meets users' needs and expectations\nc) Is not correct. It is not possible to ensure that no implementation defects remain in the delivered system as the ‘testing shows the presence, not the absence of defects’ principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects and, therefore, guarantee its correctness\nd) Is not correct. Modifying tests that cause no failures to ensure few defects remain is one way to address the ‘tests wear out’ principle. This principle is concerned with the idea that repeating identical tests on unaltered code is unlikely to uncover novel defects and therefore, modifying tests may be essential. This will not validate that the system meets users' needs and expectations",
        "rationaleImage": null
      },
      {
        "id": "C-4",
        "number": "4",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which of the following test activities are MOST likely to involve the application of boundary value analysis and equivalence partitioning?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test implementation"
          },
          {
            "key": "b",
            "text": "Test design"
          },
          {
            "key": "c",
            "text": "Test execution"
          },
          {
            "key": "d",
            "text": "Test monitoring"
          },
          {
            "key": "e",
            "text": "Test analysis"
          }
        ],
        "correctAnswers": [
          "b",
          "e"
        ],
        "rationale": "Given the following description of test analysis:\nTo identify the features that require testing, the test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. The systematic identification of test conditions as coverage items often involves using test techniques both during test analysis and as part of the test design activity.\n\nFrom the above description, it can be seen that test techniques are often used in the test analysis and test design activities. Boundary value analysis and equivalence partitioning are test techniques.\n\na) Is not correct. Test implementation is not likely to involve the use of test techniques as it is mostly concerned with assembling test cases into test procedures, while test techniques create test cases\nb) Is correct. Test design is likely to involve the use of test techniques to create test cases from test conditions and coverage items\nc) Is not correct. Test execution is not likely to involve the use of test techniques as it is mostly concerned with executing test procedures (and so test cases), while test techniques create test cases\nd) Is not correct. Test monitoring is not likely to involve the use of test techniques. Test monitoring is mostly concerned with ongoing checks to ensure the plan is being followed, while test techniques create test cases\ne) Is correct. Test analysis is likely to involve the use of test techniques to identify test conditions",
        "rationaleImage": null
      },
      {
        "id": "C-5",
        "number": "5",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following testware:\n1. Coverage items\n2. Change requests\n3. Test execution schedule\n4. Prioritized test conditions\n\nAnd the following test activities\nA. Test analysis\nB. Test design\nC. Test implementation\nD. Test completion\n\nWhich of the following BEST shows the testware produced by the activities?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1B, 2D, 3C, 4A"
          },
          {
            "key": "b",
            "text": "1B, 2D, 3A, 4C"
          },
          {
            "key": "c",
            "text": "1D, 2C, 3A, 4B"
          },
          {
            "key": "d",
            "text": "1D, 2C, 3B, 4A"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Considering each of the listed test activities and their output testware:\nA. Test analysis - prioritized test conditions (4) (e.g., acceptance criteria), and defect reports for defects identified in the test basis\nB. Test design - prioritized test cases, test charters, coverage items (1), test data requirements, and test environment requirements\nC. Test implementation - test procedures, automated test scripts, test suites, test data, test execution schedule (3), and test environment elements such as stubs, drivers, simulators, and service virtualizations\nD. Test completion - test completion report, documented lessons learned, action items for improvement, and change requests (2) (as product backlog items)\n\nThus:\na) Is correct. The correct match is: 1B, 2D, 3C, 4A\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-6",
        "number": "6",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.5",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about the different testing roles is MOST likely to be CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "In Agile software development, the test management role is the primary responsibility of the team, while the testing role is primarily the responsibility of a single individual from outside the team"
          },
          {
            "key": "b",
            "text": "The testing role is primarily responsible for test monitoring and test control, while the test management role is primarily responsible for test planning and test completion"
          },
          {
            "key": "c",
            "text": "In Agile software development, test management activities that span multiple teams are handled by a test manager outside the team, while some test management tasks are handled by the team itself"
          },
          {
            "key": "d",
            "text": "The test management role is primarily responsible for test analysis and test design, while the testing role is primarily responsible for test implementation and test execution"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Although it is correct to say that in Agile software development, some of the test management tasks may be handled by the Agile team itself, the testing role is not primarily the responsibility of a single individual from outside the team. Instead the testing is more likely to be performed by various team members following the whole-team approach\nb) Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. So, although this statement is partially correct, it is wrong to say that the testing role is primarily responsible for test monitoring and test control\nc) Is correct. In Agile software development, some of the test management tasks may be handled by the Agile team itself. However, for test activities that span multiple teams within an organization, test managers outside of the development team may perform these tasks\nd) Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion, while the testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Thus the test management role is not normally responsible for test analysis and test design, although it is correct to say that the testing role is primarily responsible for test implementation and test execution",
        "rationaleImage": null
      },
      {
        "id": "C-7",
        "number": "7",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an advantage of the whole-team approach?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Teams with no testers"
          },
          {
            "key": "b",
            "text": "Improved team dynamics"
          },
          {
            "key": "c",
            "text": "Specialist team members"
          },
          {
            "key": "d",
            "text": "Larger team sizes"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. In the whole-team approach, testers play a vital role by sharing their testing expertise with the team and guiding product development. They collaborate with other team members to achieve the desired quality levels and work with business representatives to create acceptance tests. Testers also partner with developers to determine the optimal test strategy and test automation approaches\nb) Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a synergistic effect that benefits the entire project\nc) Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, thus specialist team members are not an advantage of this approach\nd) Is not correct. There is no specific guidance on the optimum size of teams using the whole-team approach, and there is no suggestion that larger teams are better",
        "rationaleImage": null
      },
      {
        "id": "C-8",
        "number": "8",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about the independence of testing is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Independent testers will find defects due to their different technical perspective from developers, but their independence may lead to an adversarial relationship with the developers"
          },
          {
            "key": "b",
            "text": "Developers’ familiarity with their own code means they only find a few defects in it, however their shared software background with testers means these defects would also be found by the testers"
          },
          {
            "key": "c",
            "text": "Independent testing requires testers who are outside the developer’s team and ideally from outside the organization, however these testers find it difficult to understand the application domain"
          },
          {
            "key": "d",
            "text": "Testers from outside the developer’s team are more independent than testers from within the team, but the testers from within the team are more likely to be blamed for delays in product release"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The primary benefit of independence of testing is that testers are more likely to identify different types of failures and defects compared to developers, due to their varied backgrounds, technical viewpoints, and potential biases, including cognitive bias. However, the main disadvantage of independence of testing is that testers may become isolated from the development team, leading to communication problems, a lack of collaboration, and potentially an adversarial relationship, with testers being blamed for delays and bottlenecks in the release process\nb) Is not correct. A developer’s familiarity with the code does not mean that they rarely find defects in it, instead this familiarity means they can efficiently find many defects in their own code. And, rather than developers and testers having a shared background, developers having a different background to testers is normally cited as the reason that testers and developers find different kinds of defects\nc) Is not correct. Testing can be performed at different levels of independence, ranging from no independence for the author to very high independence for testers from outside the organization. In most projects, multiple levels of independence are utilized, with developers performing component testing and component integration testing, the test team performing system testing and system integration testing, and business representatives performing acceptance testing. So, testers can be in the developer’s team and do not need to come from outside the organization. Knowledge of the application domain will change from case to case and is not dependent on the level of independence\nd) Is not correct. Testing can be performed at different levels of independence, ranging from no independence for the author to very high independence for testers from outside the organization, with testers from outside the developer’s team generally more independent than testers from within the team. However, there is more reason to believe that testers from outside the team are likely to be more isolated from the developers and so are more likely to be blamed for delays in product release",
        "rationaleImage": null
      },
      {
        "id": "C-9",
        "number": "9",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.2",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a good testing practice that applies to all software development lifecycles?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "For each test level, there is a corresponding development level"
          },
          {
            "key": "b",
            "text": "For each test objective, there is a corresponding development objective"
          },
          {
            "key": "c",
            "text": "For every test activity, there is a corresponding user activity"
          },
          {
            "key": "d",
            "text": "For every development activity, there is a corresponding test activity"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, here we are attempting to equate test levels with development levels, and, although we know what is meant by ‘test levels’, there is no common understanding of the term ‘development level’\nb) Is not correct. Every software development activity has a corresponding test activity; however test objectives are quite different. For instance, there might be a test objective of ensuring that a test object adheres to a contractual requirement that a certain type of testing must be performed before delivery. In this case there is no reason for there to be a corresponding development objective\nc) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to testing and user activities. For instance, for some systems it is difficult to even identify the end users. Also, some test activities are focused on developers (e.g., testing for ease of maintainability), which has no user aspect to it\nd) Is correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity",
        "rationaleImage": null
      },
      {
        "id": "C-10",
        "number": "10",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.3",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an example of a test-first approach to development?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Component Test-Driven Development"
          },
          {
            "key": "b",
            "text": "Integration Test-Driven Development"
          },
          {
            "key": "c",
            "text": "System Test-Driven Development"
          },
          {
            "key": "d",
            "text": "Acceptance Test-Driven Development"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Component Test-Driven Development is not a correct example of a test-first approach to development\nb) Is not correct. Integration Test-Driven Development is not a correct example of a test-first approach to development\nc) Is not correct. System Test-Driven Development is not a correct example of a test-first approach to development\nd) Is correct. Acceptance Test-Driven Development (ATDD) is a well-known example of a test-first approach to development",
        "rationaleImage": null
      },
      {
        "id": "C-11",
        "number": "11",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.5",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following provides the BEST description of shift-left?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "When agreed by the developers, manual activities on the left-hand side of the test process are automated to support the principle of ‘early testing saves time and money’"
          },
          {
            "key": "b",
            "text": "Where cost-effective, test activities are moved earlier in the software development lifecycle (SDLC) to reduce the total cost of quality by reducing the number of defects found later in the SDLC"
          },
          {
            "key": "c",
            "text": "When they have spare time available, testers are required to automate tests for regression testing, starting with component tests and component integration tests"
          },
          {
            "key": "d",
            "text": "When available, testers are trained to perform tasks early in the SDLC to allow more test activities to be automated later in the SDLC"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Practices involved in shift left are aimed at implementing more test activities in the early phases of the software development life cycle (SDLC), portraying the SDLC as moving from left to right. There is no such thing as the left-hand side of the test process\nb) Is correct. Shift left emphasizes the importance of starting testing earlier in the SDLC. Implementing shift left testing necessitates additional training, and increased effort and costs during the early phases of the SDLC, nevertheless, overall savings should be higher\nc) Is not correct. Although automated component tests and component integration tests for regression testing are generally valuable, the creation of these tests is normally the responsibility of the developers, and if a continuous integration/continuous delivery (CI/CD) approach is followed, then these tests will have been submitted with the code. In some situations the tester may automate tests for regression testing, and sometimes even for component tests and component integration tests, however this is not part of shift left which moves testing earlier in the SDLC\nd) Is not correct. Training testers to perform tasks early in the SDLC would support a shift left approach by emphasizing the importance of starting testing earlier in the SDLC. However, automating more test activities to be performed later in the SDLC is not part of shift-left",
        "rationaleImage": null
      },
      {
        "id": "C-12",
        "number": "12",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.6",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is LEAST likely to occur as a result of a retrospective?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The quality of future test objects improves by identifying improvements in development practices"
          },
          {
            "key": "b",
            "text": "Test efficiency improves by speeding up the configuration of test environments through automation"
          },
          {
            "key": "c",
            "text": "End users’ understanding of the development and test processes is improved"
          },
          {
            "key": "d",
            "text": "Automated test scripts are enhanced through feedback from developers"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. One of the purposes of retrospectives is to identify potential process improvements, which, if put into practice, should result in the quality of future outputs of the development process (test objects) being higher. So, this is likely to occur as a result of a retrospective\nb) Is not correct. A benefit of retrospectives for testing includes increased test efficiency through process improvements. So, this is likely to occur as a result of a retrospective\nc) Is correct. Participants at retrospectives typically include testers, developers, architects, product owners, and business analysts, but end users are rarely invited or attend these meetings – and they are also unlikely to receive any reports from these meetings. So, it is very unlikely that they will learn and understand more about the development and test processes through retrospectives\nd) Is not correct. A benefit of retrospectives for testing includes improved quality of testware (including automated test scripts) through joint reviews with developers. So, this is likely to occur as a result of a retrospective",
        "rationaleImage": null
      },
      {
        "id": "C-13",
        "number": "13",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following test levels is MOST likely being performed if the testing is focused on validation and is not being performed by testers?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Component testing"
          },
          {
            "key": "b",
            "text": "Component integration testing"
          },
          {
            "key": "c",
            "text": "System integration testing"
          },
          {
            "key": "d",
            "text": "Acceptance testing"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Component testing (also called unit testing) involves testing individual components in isolation and is mostly verification against a specification, rather than validation against user needs. However, this testing is not normally performed by testers, as developers usually carry out this testing in their development environment\nb) Is not correct. Component integration testing involves testing the interfaces and interactions between components and is mostly verification against a specification, rather than validation against user needs. However, this testing is not normally performed by testers, as developers usually carry out this testing\nc) Is not correct. System integration testing examines the interfaces with other systems and external services and is mostly verification against a specification, rather than validation against user needs. This type of testing is also most often performed by testers\nd) Is correct. Acceptance testing focuses on validating that the system meets the user's business needs and is ready for deployment. Ideally, this testing is carried out by the end users",
        "rationaleImage": null
      },
      {
        "id": "C-14",
        "number": "14",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.3",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "The navigation system software has been updated due to it suggesting routes that break traffic laws, such as driving the wrong way down one-way streets. Which of the following BEST describes the testing that will be performed?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Only confirmation testing"
          },
          {
            "key": "b",
            "text": "Confirmation testing then regression testing"
          },
          {
            "key": "c",
            "text": "Only regression testing"
          },
          {
            "key": "d",
            "text": "Regression testing then confirmation testing"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Confirmation testing to check that the updates have resulted in a correct implementation is necessary, however, it would then be sensible to perform regression testing to ensure that no defects have been introduced or uncovered in unchanged areas of the system\nb) Is correct. Confirmation testing will check that the updates have resulted in a correct implementation, and then regression testing will be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system\nc) Is not correct. Regression testing should be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system when the update was made, however it is also necessary to perform confirmation testing that will check that the updates have resulted in a correct implementation\nd) Is not correct. Confirmation testing will check that the updates have resulted in a correct implementation, and regression testing will be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system. However, when performed (i.e., when an update needs to be tested), confirmation testing precedes regression testing",
        "rationaleImage": null
      },
      {
        "id": "C-15",
        "number": "15",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.1.3",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following example defects:\ni. Two different parts of the design specification disagree due to the complexity of the design\nii. A response time is too long and so makes users lose patience\niii. A path in the code cannot be reached during execution\niv. A variable is declared but never subsequently used in the program\nv. The amount of memory needed by the program to generate a report is too high\n\nWhich of the following BEST identifies example defects that could be found by static testing (rather than dynamic testing)?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "ii, v"
          },
          {
            "key": "b",
            "text": "iii, v"
          },
          {
            "key": "c",
            "text": "i, ii, iv"
          },
          {
            "key": "d",
            "text": "i, iii, iv"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "Considering each of the listed example defects:\ni. Two different parts of the design specification disagree due to the complexity of the design – this is an example of a specification defect, which includes inconsistencies, ambiguities, contradictions, omissions, inaccuracies, and duplications, which can most easily be found by static testing\nii. A response time is too long and so makes users lose patience – this is an example of a response time defect, which can only be detected in practice by executing the program and measuring the response time, which can most easily be found by dynamic testing\niii. A path in the code cannot be reached during execution - this is an example of a coding defect, which includes variables with undefined values, undeclared variables, duplicated or unreachable code, and excessive code complexity, which can most easily be found by static testing\niv. A variable is declared but never subsequently used in the program - this is an example of a coding defect, which includes variables with undefined values, undeclared variables, duplicated or unreachable code, and excessive code complexity, which can most easily be found by static testing\nv. The amount of memory needed by the program to generate a report is too high – this is an example of a performance defect, which can only be detected in practice by executing the program and measuring the memory used, which can most easily be found by dynamic testing\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct. The correct match for static testing is i, iii, and iv",
        "rationaleImage": null
      },
      {
        "id": "C-16",
        "number": "16",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.1",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a benefit of early and frequent stakeholder feedback?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Changes to requirements are understood and implemented earlier"
          },
          {
            "key": "b",
            "text": "It ensures business stakeholders understand user requirements"
          },
          {
            "key": "c",
            "text": "It allows product owners to change their requirements as often as they want"
          },
          {
            "key": "d",
            "text": "End users are told which requirements will not be implemented prior to release"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial. It facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner\nb) Is not correct. The feedback is from stakeholders, so providing feedback is unlikely to improve their understanding of their own user requirements\nc) Is not correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial. It facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner. However, because changes in requirements can be understood and implemented sooner, it does not mean that unlimited changes to requirements are encouraged\nd) Is not correct. The feedback is from stakeholders and does not cover communication to them. Communications with end users could include telling them about which requirements will not be implemented prior to release, but ideally this should not happen at all",
        "rationaleImage": null
      },
      {
        "id": "C-17",
        "number": "17",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.4",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following review types:\n1. Technical review\n2. Informal review\n3. Inspection\n4. Walkthrough\n\nAnd the following descriptions:\nA. Includes objectives such as gaining consensus, generating new ideas, and motivating authors to improve\nB. Includes objectives such as educating reviewers, gaining consensus, generating new ideas and detecting potential defects\nC. The main objective is detecting potential defects and it requires metrics collection to support process improvement\nD. The main objective is detecting potential defects and it generates no formal documented output\n\nWhich of the following BEST matches the review types and the descriptions?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1A, 2B, 3C, 4D"
          },
          {
            "key": "b",
            "text": "1A, 2D, 3C, 4B"
          },
          {
            "key": "c",
            "text": "1B, 2C, 3D, 4A"
          },
          {
            "key": "d",
            "text": "1C, 2D, 3A, 4B"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Considering each of the listed review types:\n1. Technical review - This type of review is performed by technically qualified reviewers and led by a moderator. The objectives are to gain consensus and make decisions on technical problems while also evaluating quality and building confidence in the work product, generating new ideas, motivating and enabling authors to improve, and detecting anomalies\n2. Informal review - The main objective is to detect anomalies. The process is not defined and does not require formal documented output\n3. Inspection - This is the most formal review type, and it follows the complete generic review process. The primary objective is to find the most anomalies, and other objectives include evaluating quality and building confidence in the work product, motivating and enabling authors to improve, and collecting metrics that can be used to enhance the software development lifecycle (SDLC), including the inspection process. The author cannot act as the review leader or scribe\n4. Walkthrough - Led by the author, this type of review serves various objectives such as evaluating quality and building confidence in the work product, educating reviewers, gaining consensus, generating new ideas, motivating and enabling authors to improve, and detecting anomalies. Reviewers might perform an individual review before the walkthrough, but this is not mandatory\n\nA. Includes objectives such as gaining consensus, generating new ideas, and motivating authors to improve\nB. Includes objectives such as educating reviewers, gaining consensus, generating new ideas and detecting anomalies\nC. The main objective is detecting anomalies and it requires metrics collection to support process improvement\nD. The main objective is detecting anomalies and it generates no formal documented output\n\nThus:\na) Is not correct\nb) Is correct.\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-18",
        "number": "18",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.5",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a factor that contributes to a successful review?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Ensure management participate as reviewers"
          },
          {
            "key": "b",
            "text": "Split large work products into smaller parts"
          },
          {
            "key": "c",
            "text": "Set reviewer evaluation as an objective"
          },
          {
            "key": "d",
            "text": "Plan to cover one document per review"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. To ensure successful reviews, it is important to secure management's support for the review process. However that does not mean that they should participate as reviewers\nb) Is correct. To ensure successful reviews, it's important to break the work product into parts that are small enough to be reviewed in a reasonable timescale to prevent reviewers from losing focus during individual reviews or review meetings\nc) Is not correct. To ensure successful reviews, it's important to clearly define objectives and measurable exit criteria, without evaluating participants\nd) Is not correct. To ensure successful reviews, it's important to break down the review into smaller chunks to prevent reviewers from losing focus during individual reviews or review meetings. So you should not plan to cover one document per review",
        "rationaleImage": null
      },
      {
        "id": "C-19",
        "number": "19",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.1.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "What is the MAIN difference between black-box test techniques and experience-based test techniques?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The test object"
          },
          {
            "key": "b",
            "text": "The test level at which the test technique is used"
          },
          {
            "key": "c",
            "text": "The test basis"
          },
          {
            "key": "d",
            "text": "The software development lifecycle (SDLC) in which the test technique can be used"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. In most cases both black-box test techniques and experience-based test techniques can be used for the same test objects\nb) Is not correct. Both black-box test techniques and experience-based test techniques can be used at all test levels\nc) Is correct. Black-box test techniques (also known as specification-based techniques) are based on an analysis of the specified behavior of the test object without reference to its internal structure. So, the test basis is usually a specification. Experience-based test techniques effectively use the knowledge and experience of testers for the design and implementation of test cases. This means that the tester, when designing tests, may not use the specification at all\nd) Is not correct. Experience-based test techniques can detect defects that may be missed using black-box (and white-box) test techniques. Hence, experience-based test techniques are complementary to black-box test techniques and white-box test techniques and both black-box test techniques and experience-based test techniques can be used in all SDLCs",
        "rationaleImage": null
      },
      {
        "id": "C-20",
        "number": "20",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.1",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a PIN validator, which accepts valid PINs and rejects invalid PINs. A PIN is a sequence of digits. A PIN is valid if it consists of four digits, which are not all the same digit. You have identified the following valid equivalence partitions:\n\nVariable: PIN code length\n• The partition “length correct” - four-digit PINs\n• The partition “length incorrect” - PINs with length other than 4\n\nVariable: Number of different digits\n• The partition “number of different digits correct” - PINs with at least two different digits\n• The partition “number of different digits incorrect” - PINs with all digits being the same\n\nWhich of the following is the BEST set of input test data to cover the identified equivalence partitions?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "12, 1111, 1234, 12345"
          },
          {
            "key": "b",
            "text": "1, 123, 1111, 1234"
          },
          {
            "key": "c",
            "text": "11, 12, 1111, 12345"
          },
          {
            "key": "d",
            "text": "123, 1222, 12345"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct.\n• Value “12” covers “length incorrect, too few digits”\n• Value “1111” covers “length correct” and “number of different digits incorrect\n• Value “1234” again covers “length correct” and “number of different digits correct”\n• Value “12345” covers “length incorrect, too many digits”\nb) Is not correct. All partitions are covered, however it only covers the lower side of “length incorrect”\nc) Is not correct. There are no value covering “correct PIN”\nd) Is not correct. There are no value covering “number of different digits”",
        "rationaleImage": null
      },
      {
        "id": "C-21",
        "number": "21",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.2",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "A developer was asked to implement the following business rule:\n\n```\nINPUT: value (integer number)\nIF (value ≤ 100 OR value ≥ 200) THEN write “value incorrect”\nELSE write “value OK”\n```\n\nYou design the test cases using 2-value boundary value analysis.\n\nWhich of the following sets of test inputs achieves the greatest coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "100, 150, 200, 201"
          },
          {
            "key": "b",
            "text": "99, 100, 200, 201"
          },
          {
            "key": "c",
            "text": "98, 99, 100, 101"
          },
          {
            "key": "d",
            "text": "101, 150, 199, 200"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "The equivalence partitions are: {…, 99, 100}, {101, 102, …, 198, 199}, {200, 201, …}.\nThus, there are 4 boundary values, which are: 100, 101, 199 and 200.\nIn 2-value BVA, for each boundary value there are two coverage items (the boundary value and its closest neighbor belonging to the adjacent partition). As the closest neighbors are also boundary values in the adjacent partition, then there are just four coverage items.\n\nThus:\na) Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage\nb) Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage\nc) Is not correct. Only 100 and 101 are valid coverage items for 2-value BVA, so we achieve 50% coverage\nd) Is correct. 101, 199 and 200 are valid coverage items for 2-value BVA, so we achieve 75% coverage",
        "rationaleImage": null
      },
      {
        "id": "C-22",
        "number": "22",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are working on a project to develop a system to analyze driving test results. You have been asked to design test cases based on the following decision table.\n\n| | R1 | R2 | R3 |\n| --- | --- | --- | --- |\n| C1: First attempt at the exam? | - | - | F |\n| C2: Theoretical exam passed? | T | F | - |\n| C3: Practical exam passed? | T | - | F |\n| Issue a driving license? | X | | |\n| Request additional driving lessons? | | | X |\n| Request to take the exam again? | | X | |\n\nWhat test data will show that there are contradictory rules in the decision table?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "C1 = T, C2 = T, C3 = F"
          },
          {
            "key": "b",
            "text": "C1 = T, C2 = F, C3 = T"
          },
          {
            "key": "c",
            "text": "C1 = T, C2 = T, C3 = T and C1 = F, C2 = T, C3 = T"
          },
          {
            "key": "d",
            "text": "C1 = F, C2 = F, C3 = F"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The combination (T, T, F) does not match any rule. This is an example of omission, not a contradiction\nb) Is not correct. The combination (T, F, T) matches only one column, R2, so there is no contradiction\nc) Is not correct. Both combinations (T, T, T) and (F, T, T) match only one column, R1, so there is no contradiction\nd) Is correct. The combination (F, F, F) matches both R2 and R3, but R2 and R3 have different actions, so this shows a contradiction between R2 and R3.",
        "rationaleImage": null
      },
      {
        "id": "C-23",
        "number": "23",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.4",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are designing test cases based on the following state transition diagram:\n\nWhat is the MINIMUM number of test cases required to achieve 100% valid transitions coverage?",
        "image": "assets/diagrams/set_c_q_194.png",
        "options": [
          {
            "key": "a",
            "text": "3"
          },
          {
            "key": "b",
            "text": "2"
          },
          {
            "key": "c",
            "text": "5"
          },
          {
            "key": "d",
            "text": "6"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "The following three transitions:\n“REQUESTING -> CONFIRMED”\n“WAITING LIST -> CONFIRMED”\n“WAITING LIST -> END”\ncannot appear in the same test case, which suggests that at least three test cases are required. All the other transitions can appear in combination with one or more of these three transitions, so we need a minimum of three test cases. In fact, only three sequences are possible:\nTC1: START (Room request) → REQUESTING (Available) → CONFIRMED (Pay) → END\nTC2: START (Room request) → REQUESTING (Not available) → WAITING LIST (Available) → CONFIRMED (Pay) → END\nTC3: START (Room request) → REQUESTING (Not available) → WAITING LIST (Cancel) → END\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-24",
        "number": "24",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You want to apply branch testing to the code represented by the following control flow graph.\n\nHow many coverage items do you need to test?",
        "image": "assets/diagrams/set_c_q_203.png",
        "options": [
          {
            "key": "a",
            "text": "2"
          },
          {
            "key": "b",
            "text": "4"
          },
          {
            "key": "c",
            "text": "8"
          },
          {
            "key": "d",
            "text": "7"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "In branch testing the coverage items are branches, which are represented by the edges of a control flow graph. There are 8 edges in the control flow graph.\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-25",
        "number": "25",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "How can white-box testing be useful in support of black-box testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "White-box coverage measures can help testers evaluate black-box tests in terms of the code coverage achieved by these black-box tests"
          },
          {
            "key": "b",
            "text": "White-box coverage analysis can help testers identify unreachable fragments of the source code"
          },
          {
            "key": "c",
            "text": "Branch testing subsumes black-box test techniques, so achieving full branch coverage guarantees achieving full coverage of any black-box technique"
          },
          {
            "key": "d",
            "text": "White-box test techniques can provide coverage items for black-box techniques"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Performing only black-box testing does not provide a measure of actual code coverage. White-box coverage measures provide an objective measurement of coverage and provide the necessary information to allow additional tests to be generated to increase this coverage, and subsequently increase confidence in the code\nb) Is not correct. This statement is correct, but it has nothing to do with black-box testing\nc) Is not correct. In general there are no relationships between white-box test techniques and black-box test techniques\nd) Is not correct. White-box test techniques are used to design tests based on the test object itself, while black-box test techniques are used to design tests based on the specification. Therefore, there is no relation between coverage items derived from these two types of test techniques",
        "rationaleImage": null
      },
      {
        "id": "C-26",
        "number": "26",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Consider the following list:\n• Correct input not accepted\n• Incorrect input accepted\n• Wrong output format\n• Division by zero\n\nWhat test technique is MOST PROBABLY used by the tester who uses this list when performing testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Exploratory testing"
          },
          {
            "key": "b",
            "text": "Fault attack"
          },
          {
            "key": "c",
            "text": "Checklist-based testing"
          },
          {
            "key": "d",
            "text": "Boundary value analysis"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Exploratory testing uses test charters, not a list of possible defects/failures. Although exploratory testing can incorporate the use of other test techniques, in this case a fault attack is the most likely option\nb) Is correct. This is a list of possible failures. Fault attacks are a methodical approach to the implementation of error guessing and require the tester to create or acquire a list of possible errors, defects and failures, and to design tests that will identify defects associated with the errors, expose the defects, or cause the failures\nc) Is not correct. The tester is using a checklist of items to support their testing. Both error guessing and checklist-based testing use such lists, however, the list here is of possible failures, not test conditions, and so the MOST PROBABLE test technique is fault attack, which focuses on errors, defects and failures\nd) Is not correct. BVA is based on an analysis of boundary values of equivalence partitions. The above list does not mention equivalence partitions or their boundaries",
        "rationaleImage": null
      },
      {
        "id": "C-27",
        "number": "27",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describes how using checklist-based testing can result in increased coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Checklist items can be defined at a sufficiently low level of detail, so the tester can implement and execute detailed test cases based on these items"
          },
          {
            "key": "b",
            "text": "Checklists can be automated, so each time an automated test execution covers the checklist items, it results in additional coverage"
          },
          {
            "key": "c",
            "text": "Each checklist item should be tested separately and independently, so the elements cover different areas of the software"
          },
          {
            "key": "d",
            "text": "Two testers designing and executing tests based on the same high-level checklist items will typically perform the testing in slightly different ways"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Although it is true that the tester can implement and execute detailed test cases based on the checklist, it does not explain how this would result in increased coverage\nb) Is not correct. Checklist items should not be automated. But even if they are, the automated test scripts always execute the tests in the same way, which usually does not result in increased coverage\nc) Is not correct. It is true that each checklist item should be tested separately and independently. But this impacts the test execution order and does not impact the achieved coverage, and so does not result in increased coverage\nd) Is correct. If the checklists are high-level, some variability in the actual testing is likely to occur, resulting in potentially greater coverage but less repeatability. If two testers follow a checklist of high-level items, each of them may use different test data, test steps, etc. This way, one tester will probably cover some areas not covered by the other tester and this will result in increased coverage",
        "rationaleImage": null
      },
      {
        "id": "C-28",
        "number": "28",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following provides the BEST example of a scenario-oriented acceptance criterion?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The application must allow users to delete their account and all associated data upon request"
          },
          {
            "key": "b",
            "text": "When a customer adds an item to their cart and proceeds to checkout, they should be prompted to log in or create an account if they haven’t already done so"
          },
          {
            "key": "c",
            "text": "IF (contain(product(23).Name, cart.products())) THEN return FALSE"
          },
          {
            "key": "d",
            "text": "The website must comply with the ICT Accessibility 508 Standards and ensure that all content is accessible to users with disabilities"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to (in this case, the right to be forgotten). This is an example of a rule-oriented acceptance criterion\nb) Is correct. This acceptance criterion describes an example scenario that must be realized by the system. This is an example of a scenario-oriented acceptance criterion\nc) Is not correct. This sentence looks more like a line of code that implements some business rule. Acceptance criteria should be written in collaboration with business representatives, and therefore should be written in language they understand. This sentence will most likely be unintelligible to these stakeholders\nd) Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to and how compliance will be ensured. Therefore, this is an example of a rule-oriented acceptance criterion, not a scenario-based acceptance criterion",
        "rationaleImage": null
      },
      {
        "id": "C-29",
        "number": "29",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are using acceptance test-driven development and designing test cases based on the following user story:\n\nAs a Regular or Special user, I want to be able to use my electronic floor card, to access specific floors.\n\nAcceptance Criteria:\nAC1: Regular users have access to floors 1 to 3\nAC2: Floor 4 is only accessible to Special users\nAC3: Special users have all the access rights of Regular users\n\nWhich test case is the MOST reasonable one to test AC3?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Check that a Regular user can access floors 1 and 3"
          },
          {
            "key": "b",
            "text": "Check that a Regular user cannot access floor 4"
          },
          {
            "key": "c",
            "text": "Check that a Special user can access floor 5"
          },
          {
            "key": "d",
            "text": "Check that a Special user can access floors 1, 2 and 3"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user\nb) Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user\nc) Is not correct. There is no floor 5 described in the acceptance criteria. The test cases should not extend the scope of the user story. But even if we would like to perform negative testing, this test is not directly related to AC3\nd) Is correct. This is the way we can check if a Special user can access floors which are accessible to a Regular user",
        "rationaleImage": null
      },
      {
        "id": "C-30",
        "number": "30",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT a purpose of a test plan?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "To define test data and expected results for component tests and component integration tests"
          },
          {
            "key": "b",
            "text": "To define as exit criteria from the component test level that “100% statement coverage and 100% branch coverage must be achieved”"
          },
          {
            "key": "c",
            "text": "To describe what fields the test progress report shall contain and what should be the form of this report"
          },
          {
            "key": "d",
            "text": "To explain why system integration testing will be excluded from testing, although the test strategy requires this test level"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The test plan may include test data requirements (as part of the test approach), but not the detailed test data for test cases. Test data is part of the test cases, not the test plan. Also, it is usually impossible to define such data when the test plan is created, because it is not exactly known what the components will look like\nb) Is not correct. One of the purposes of a test plan is to help ensure that test activities will meet the established criteria, by including entry criteria and exit criteria. The code coverage criteria are an example of such criteria for the component test level\nc) Is not correct. Documentation templates are typical content of a test plan. This helps to facilitate communication between the stakeholders by defining a standard way of communicating or reporting\nd) Is not correct. One of the purposes of a test plan is to demonstrate that testing will adhere to the existing test policy and test strategy, or to explain why the testing will deviate from them. This is an example of explaining the deviation, regarding the test levels that will be (or will not be) followed",
        "rationaleImage": null
      },
      {
        "id": "C-31",
        "number": "31",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.4",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "At the beginning of each iteration, the team estimates the amount of work (in person-days) they will need to complete during the iteration. Let E(n) be the estimated amount of work for iteration n, and let A(n) be the actual amount of work done in iteration n. From the third iteration, the team uses the following estimation model based on extrapolation:\n\nE(n) = (3 * A(n - 1) + A(n - 2)) / 4\n\nThe graph shows the estimated and actual amount of work for the first four iterations.\n\nWhat is the estimated amount of work for iteration #5?",
        "image": "assets/diagrams/set_c_q31_chart.png",
        "options": [
          {
            "key": "a",
            "text": "10.5 person-days"
          },
          {
            "key": "b",
            "text": "8.25 person-days"
          },
          {
            "key": "c",
            "text": "6.5 person-days"
          },
          {
            "key": "d",
            "text": "9.4 person-days"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "From the graph we have:\nA(4)=6 and A(3)=8 (the last two gray boxes).\nFrom the formula we obtain:\nE(5) = (3*A(4) + A(3)) / 4 = (3*6+8) / 4 = 26 / 4 = 6.5 person-days.\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-32",
        "number": "32",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.5",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are preparing a test execution schedule for executing seven test cases TC 1 to TC 7.\n\nThe following figure includes the priorities of these test cases (1=highest priority, 3 = lowest priority).\n\nThe figure also shows the dependencies between test cases using arrows. For instance, the arrow from TC 4 to TC 5 means that TC 5 can only be executed if TC 4 was previously executed.\n\nWhich test case should be executed sixth?",
        "image": "assets/diagrams/set_c_q_239.png",
        "options": [
          {
            "key": "a",
            "text": "TC 3"
          },
          {
            "key": "b",
            "text": "TC 5"
          },
          {
            "key": "c",
            "text": "TC 6"
          },
          {
            "key": "d",
            "text": "TC 2"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "We want to run test cases according to their priorities, but we also need to consider the dependencies.\nIf we only consider priorities, we want to first run TC 5 and TC 7 (highest priority), then TC 1, TC 3, and TC 4, and finally TC 2 and TC 6 (lowest priority).\nHowever, in order to run TC 7, we need to first run TC 4.\nIn order to run TC 5, we need to run TC 4 and TC 2, but TC 2 is blocked by TC 1, which should be run prior to TC 2.\nSo, in order to run priority 1 test cases as early as possible, the first five test cases should be: TC 4 - TC 7 - TC 1 - TC 2 - TC 5.\nNext, we need to run TC 3, because it has higher priority than TC 6.\nThus the full schedule will be TC 4 – TC 7 – TC 1 – TC 2 – TC 5 – TC 3 – TC 6.\nSo, the sixth test case will be TC 3.\n\nThus:\na) Is correct\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "C-33",
        "number": "33",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.6",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "What does the test pyramid model show?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "That tests may have different priorities"
          },
          {
            "key": "b",
            "text": "That tests may have different granularity"
          },
          {
            "key": "c",
            "text": "That tests may require different coverage criteria"
          },
          {
            "key": "d",
            "text": "That tests may depend on other tests"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The test pyramid model does not provide information about test priorities\nb) Is correct. The test pyramid model shows that different tests have different levels of granularity\nc) Is not correct. The test pyramid model is independent of coverage criteria\nd) Is not correct. Test pyramid model does not show any relations between different tests",
        "rationaleImage": null
      },
      {
        "id": "C-34",
        "number": "34",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.7",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "What is the relationship between the testing quadrants, test levels and test types?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Testing quadrants represent particular combinations of test levels and test types, defining their location in the software development lifecycle"
          },
          {
            "key": "b",
            "text": "Testing quadrants describe the degree of granularity of individual test types performed at each test level"
          },
          {
            "key": "c",
            "text": "Testing quadrants assign the test types that can be performed to the test levels"
          },
          {
            "key": "d",
            "text": "Testing quadrants group test levels and test types by several criteria such as targeting specific stakeholders"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Testing quadrants group test levels and test types separately according to several criteria. They do not represent any combinations of test levels and test types and they are not related to any location within a software development lifecycle. Both test levels and test types are treated separately in the testing quadrants model\nb) Is not correct. Testing quadrants group test levels and test types according to several criteria. They do not describe the degree of granularity of individual test types performed at each test level. Such a model, regarding the test levels, is called the test pyramid\nc) Is not correct. The statement is wrong, because in general any test type can be performed at any test level\nd) Is correct. The testing quadrants group test levels, test types, test activities, test techniques and work products in Agile software development. In this model, tests can be business facing or technology facing. Tests can support the team (i.e., guide the development) or critique the product (i.e., measure its behavior against expectations). The combination of these two viewpoints determines the four quadrants",
        "rationaleImage": null
      },
      {
        "id": "C-35",
        "number": "35",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.2.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is an example of how product risk analysis may influence the thoroughness and scope of testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Continuous risk monitoring allows us to identify an emerging risk as soon as possible"
          },
          {
            "key": "b",
            "text": "Risk identification allows us to implement risk mitigation activities and reduce the risk level"
          },
          {
            "key": "c",
            "text": "The assessed risk level helps us to select the rigor of testing"
          },
          {
            "key": "d",
            "text": "Risk analysis allows us to derive coverage items"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Risk monitoring is part of risk control, not risk analysis\nb) Is not correct. Risk identification itself does not allow us to implement risk mitigation activities. The mitigating actions are defined during the risk control phase\nc) Is correct. This is an example of how risk analysis influences the thoroughness and scope of testing\nd) Is not correct. Coverage items are derived using test techniques, not through risk analysis",
        "rationaleImage": null
      },
      {
        "id": "C-36",
        "number": "36",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.3.2",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following activities in the test process makes the MOST use of test progress reports?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test design"
          },
          {
            "key": "b",
            "text": "Test completion"
          },
          {
            "key": "c",
            "text": "Test analysis"
          },
          {
            "key": "d",
            "text": "Test planning"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test design\nb) Is correct. A test completion report is prepared during test completion, when a project, test level, or test type is complete and when, ideally, its exit criteria have been met. This report uses information from test progress reports and other data\nc) Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test analysis\nd) Is not correct. Test progress reports are most used during test monitoring and test control, and test completion, not during test planning",
        "rationaleImage": null
      },
      {
        "id": "C-37",
        "number": "37",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.4.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT an example of how configuration management supports testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "All commits to the repository are uniquely identified and version controlled"
          },
          {
            "key": "b",
            "text": "All changes in the test environment elements are tracked"
          },
          {
            "key": "c",
            "text": "All requirement specifications are referenced unambiguously in test plans"
          },
          {
            "key": "d",
            "text": "All identified defects have an assigned status"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. When a user reports a software failure, thanks to the unique identification of commits, it is possible to reassemble the files from the software version which was used by the user (as well as the corresponding versions of the test scripts) and thus reproduce the failure and locate the defect faster\nb) Is not correct. If a change to the test environment causes unexpected issues during testing, configuration management allows testers to roll back to a previous version of the environment. This ensures that testing can continue without being affected by the change\nc) Is not correct. Configuration management ensures that all identified documentation (e.g., requirement specifications) and software items are referenced unambiguously in test documentation (e.g., test plans)\nd) Is correct. This is ensured by defect management, not by the configuration management process",
        "rationaleImage": null
      },
      {
        "id": "C-38",
        "number": "38",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.5.1",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Consider the following defect report for a web-based shopping application:\n\n```\nApplication: WebShop v0.99\n\nDefect: Login button not working\n\nSteps to Reproduce:\n\nLaunch the website\nClick on the login button\n\nExpected result: The user should be redirected to the login page.\nActual result: The login button does not respond when clicked.\n\nSeverity: High\nPriority: Urgent\n```\n\nWhat is the MOST important information that is missing from this defect report?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Name of the tester and date"
          },
          {
            "key": "b",
            "text": "Test environment elements and their version numbers"
          },
          {
            "key": "c",
            "text": "Identification of the test object"
          },
          {
            "key": "d",
            "text": "Impact on the interests of stakeholders"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. This is important, but not as important as test environment elements\nb) Is correct. The important thing that is missing is the identification of the browser and device used for the testing. The browser and device information are important because such a defect can be browser- or device-specific. For example, a login button may work fine on one browser (or one version of a specific browser) but not on another. Therefore, the browser and device information can help the developers to reproduce the issue and find the root cause of the problem more quickly\nc) Is not correct. The test object is identified (WebShop v0.99)\nd) Is not correct. The impact is included – this is severity (high)",
        "rationaleImage": null
      },
      {
        "id": "C-39",
        "number": "39",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.1.1",
        "chapter": 6,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Tools from which of the following categories help with the organization of test cases, detected defects and configuration management?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test execution and coverage tools"
          },
          {
            "key": "b",
            "text": "Test design and implementation tools"
          },
          {
            "key": "c",
            "text": "Defect management tools"
          },
          {
            "key": "d",
            "text": "Test management tools"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Test execution and coverage tools facilitate the automated execution of test cases and the measurement of the coverage achieved by running those test cases. However, these tools do not help with the organization of defects and configuration management\nb) Is not correct. Test design and test implementation tools facilitate the generation of test cases, test data and test procedures, but they do not help with the organization of defects and configuration management\nc) Is not correct. Defect management tools are used to manage defects but are not testing tools and are not used to organize test cases or configuration management\nd) Is correct. Test management tools increase the test process efficiency by facilitating the management of the software development lifecycle (SDLC), requirements, tests, defects, and configuration management",
        "rationaleImage": null
      },
      {
        "id": "C-40",
        "number": "40",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.2.1",
        "chapter": 6,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be a benefit of test automation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The capability of generating test cases without access to the test basis"
          },
          {
            "key": "b",
            "text": "The achievement of increased coverage through more objective assessment"
          },
          {
            "key": "c",
            "text": "The increase in test execution times available with higher processing power"
          },
          {
            "key": "d",
            "text": "The prevention of human errors through greater consistency and repeatability"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. ‘The capability of generating test cases without access to the test basis’ is not possible. The generation of test cases by either testers or tools requires access to the test basis\nb) Is not correct. ‘The achievement of increased coverage through more objective assessment’ is not a direct benefit of test automation. Test automation will provide more objective assessment of coverage, however that objective assessment will not increase the coverage. Only by using the results of the coverage to write further test cases can the coverage possibly be increased\nc) Is not correct. ‘The increase in test execution times available with higher processing power’ is a contradictory statement as higher processing power would normally reduce execution times, and increased execution times are not a benefit as the testing would take longer\nd) Is correct. The prevention of human errors through greater consistency and repeatability is a benefit of test automation as test automation cannot suffer from human errors. For instance, it means that tests are consistently derived from requirements, test data is created in a systematic manner, and tests are executed by a tool in the same order with the same frequency",
        "rationaleImage": null
      }
    ]
  },
  {
    "setId": "D",
    "title": "Sample Exam Set D",
    "version": "1.5",
    "releaseDate": "May 2, 2025",
    "syllabusVersion": "4.0",
    "source": "ISTQB® Certified Tester Foundation Level (CTFL) v4.0 Sample Exam Set D v1.5",
    "questions": [
      {
        "id": "D-1",
        "number": "1",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.1.1",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a typical test objective?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Finding and fixing defects in the test object"
          },
          {
            "key": "b",
            "text": "Maintaining effective communications with developers"
          },
          {
            "key": "c",
            "text": "Validating that legal requirements have been met"
          },
          {
            "key": "d",
            "text": "Building confidence in the quality of the test object"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Finding and fixing defects in the test object is not a typical test objective as although identifying defects is an objective of testing, fixing defects is not a test activity\nb) Is not correct. Maintaining effective communications with developers is not a typical test objective although it is useful in achieving other objectives of testing, such as providing stakeholders with information that enables them to make informed decisions. It is not a primary reason for performing testing\nc) Is not correct. Validating that legal requirements have been met is not a typical test objective because validation is concerned with checking whether the system meets users’ and other stakeholders’ needs in its operational environment. Checking that legal requirements have been met is a form of verification\nd) Is correct. Building confidence in the quality of the test object is achieved by executing tests that passed",
        "rationaleImage": null
      },
      {
        "id": "D-2",
        "number": "2",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.2.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "A designer documents a design for a user interface that does not suitably address disabled users because the designer is tired. The programmer implements the user interface in line with the design but as they are working under severe time pressure, they do not include suitable exception handling in their program code for bonus calculations. When the operational system is used, complaints are made by some disabled users about the interface and the company is subsequently fined by the relevant regulatory authority. No one notices that bonus calculations are sometimes incorrect.\n\nWhich of the following statements is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The miscalculation of bonuses is a defect that occasionally occurs"
          },
          {
            "key": "b",
            "text": "The fine received for failing to address some disabled users is a failure"
          },
          {
            "key": "c",
            "text": "The programmer working under severe time pressure is a root cause"
          },
          {
            "key": "d",
            "text": "The design of the user interface includes a designer error"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The miscalculation of bonuses is a failure by the system, not a defect\nb) Is not correct. The system not suitably supporting disabled users is a failure which eventually results in a fine, but the fine itself is not a failure (it appears to be the correct functioning of the regulatory system)\nc) Is correct. The error is made by the programmer and this mistake is caused by them working under severe time pressure, which is the root cause of the subsequent defect\nd) Is not correct. The poor design of the user interface, which does not suitably address disabled users, is a design defect caused by the designer error. Thus the design of the user interface includes a design defect not a designer error",
        "rationaleImage": null
      },
      {
        "id": "D-3",
        "number": "3",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.3.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Test conditions are being used by testers to generate test cases and execute tests. Even though the test conditions remain the same, the test cases are varied each time. Which of the following ‘principles of testing’ is being addressed through the variation of test cases?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Tests wear out"
          },
          {
            "key": "b",
            "text": "Absence-of-defects fallacy"
          },
          {
            "key": "c",
            "text": "Early testing saves time and money"
          },
          {
            "key": "d",
            "text": "Defects cluster together"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The ‘tests wear out’ principle is concerned with the idea that repeating identical tests on unaltered code is unlikely to uncover novel defects and therefore, modifying tests may be essential. By using test conditions to generate new tests each time, the tests will not be identical and the risk of the tests wearing out is reduced\nb) Is not correct. The ‘absence-of-defects fallacy’ principle is concerned with ensuring that users’ needs are fulfilled even if lots of testing is done and no defects are found (i.e., validation is also necessary). The use of test conditions to generate test cases and execute tests does not directly address this concern\nc) Is not correct. The ‘early testing saves time and money’ principle is concerned with fixing defects early on to prevent the occurrence of subsequent defects in derived work products, thereby reducing costs and the likelihood of failures. This is typically addressed by starting testing (both static and dynamic) as early as possible, but this is not addressed by using test conditions to generate test cases and execute tests\nd) Is not correct. The ‘Defects cluster together’ principle is concerned with the distribution of defects in a system, which typically follows a Pareto distribution. The use of test conditions to generate test cases and execute tests does not address this concern, which is typically addressed by risk-based testing",
        "rationaleImage": null
      },
      {
        "id": "D-4",
        "number": "4",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.1",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following test tasks:\n1. Derive test cases from test conditions\n2. Identify reusable testware\n3. Organize test cases into test procedures\n4. Evaluate the test basis and the test object\n\nAnd the following test activities:\nA. Test analysis\nB. Test design\nC. Test implementation\nD. Test completion\n\nWhich of the following BEST matches the tasks with the activities?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "1B, 2A, 3D, 4C"
          },
          {
            "key": "b",
            "text": "1B, 2D, 3C, 4A"
          },
          {
            "key": "c",
            "text": "1C, 2A, 3B, 4D"
          },
          {
            "key": "d",
            "text": "1C, 2D, 3A, 4B"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Considering each of the listed test activities and their tasks:\nA. Test analysis - To identify the features that require testing, the test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. During this test analysis, defects in the test basis are typically uncovered, and the test object's testability may also be assessed. (Task 4)\nB. Test design - Involves using test conditions to create test cases and other necessary testware, such as test data requirements and test charters for exploratory testing. (Task 1)\nC. Test implementation - Test procedures, such as manual and automated test scripts, are created from test cases and may be assembled into test suites. Test procedures are prioritized and arranged in a test execution schedule. (Task 3)\nD. Test completion - Occurs at project milestones, such as release, end of iteration or end of test level. Testware is identified and archived or handed to the appropriate teams for reuse, the test environment is shut down, and the test activities are analyzed for lessons learned and future improvements. (Task 2)\n\nThus:\na) Is not correct\nb) Is correct. The CORRECT match is: 1B, 2D, 3C, 4A\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-5",
        "number": "5",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following testware:\ni. Test completion report\nii. Data held in a database used for test inputs and expected results\niii. The list of elements needed to build the test environment\niv. Documented sequences of test cases in execution order\nv. Test cases\n\nWhich of the following BEST shows the testware produced as a result of performing test implementation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "ii, iv"
          },
          {
            "key": "b",
            "text": "iii, v"
          },
          {
            "key": "c",
            "text": "i, ii, v"
          },
          {
            "key": "d",
            "text": "i, iii, iv"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Considering each of the listed testware, and the test activity that produces it:\ni. The test completion report is an output of test completion\nii. Data held in a database used for inputs and expected results is the test data - output of test implementation\niii. The list of elements needed to build the test environment is the test environment requirements - output of test design\niv. Documented sequences of test cases in execution order are the test procedures - output of test implementation\nv. Test cases - output of test design\n\nTest implementation produces the following outputs: test procedures (iv), automated test scripts, test suites, test data (ii), test execution schedule, and test environment elements such as stubs, drivers, simulators, and service virtualizations.\n\nThus:\na) Is correct. Items ii and iv in the list are produced as a result of test implementation\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-6",
        "number": "6",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.4.5",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to describe a task performed by someone in a test management role?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Evaluate the test basis and the test object"
          },
          {
            "key": "b",
            "text": "Define test environment requirements"
          },
          {
            "key": "c",
            "text": "Assess testability of the test object"
          },
          {
            "key": "d",
            "text": "Create the test completion report"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Evaluating the test basis for defects and the test object for testability are tasks performed as part of test analysis, so it is likely they are tasks performed by the testing role\nb) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Defining the test environment requirements is a task performed as part of test design, so it is likely to be a task performed by the testing role\nc) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Assessing the testability of a test object is a task performed as part of test analysis, so it is likely to be a task performed by the testing role\nd) Is correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. Thus, creating the test completion report, which is the prime output from the test completion, is likely to be a task performed by the test management role",
        "rationaleImage": null
      },
      {
        "id": "D-7",
        "number": "7",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.2",
        "chapter": 1,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an advantage of the whole team approach?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Improved communication between team members"
          },
          {
            "key": "b",
            "text": "Decreased individual accountability for quality"
          },
          {
            "key": "c",
            "text": "Faster deployment of deliverables to the end users"
          },
          {
            "key": "d",
            "text": "Reduced collaboration with external business users"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. The whole team approach promotes robust communication and collaboration between the team members\nb) Is not correct. While the whole team approach prioritizes collective accountability for quality, each individual team member is still equally accountable for quality\nc) Is not correct. The whole team approach is about how the team works together, with the aim of higher quality deliverables, but it does not necessarily result in faster deployment to end users\nd) Is not correct. When using the whole team approach, testers work with business representatives to create acceptance tests. There is no suggestion that the approach will reduce collaboration with external business users",
        "rationaleImage": null
      },
      {
        "id": "D-8",
        "number": "8",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-1.5.3",
        "chapter": 1,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following benefits and drawbacks of the independence of testing:\ni. The testers work in a different location from the developers\nii. Testers question the assumptions programmers make while writing code\niii. A confrontational dynamic has been established between testers and developers\niv. Developers have convinced themselves that testers are mostly accountable for quality\nv. Testers have different biases than those held by the developers\n\nWhich are MOST likely to be considered benefits?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, iv"
          },
          {
            "key": "b",
            "text": "ii, v"
          },
          {
            "key": "c",
            "text": "i, iii, iv"
          },
          {
            "key": "d",
            "text": "ii, iii, v"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Considering each of the listed benefits and drawbacks of the independence of testing:\ni. Ideally, we want close collaboration between testers and developers, which is not increased by isolation. Thus, this is a disadvantage\nii. Testers and developers have varied backgrounds, technical viewpoints, and potential biases, allowing testers to usefully challenge assumptions made by stakeholders during system specification and implementation. Thus, this is an advantage\niii. The main disadvantage of independence of testing is that testers may become isolated from the development team, leading to communication problems, a lack of collaboration, and potentially an adversarial relationship, with testers being blamed for delays and bottlenecks in the release process. Thus, this is a disadvantage\niv. One of the disadvantages of independence of testing is that testers may become isolated from the development team, leading to developers feeling less accountable for quality. Thus, this is a disadvantage\nv. The primary benefit of independence of testing is that testers are more likely to identify different types of failures and defects compared to developers, due to their varied backgrounds, technical viewpoints, and potential biases, including cognitive bias\n\nThus:\na) Is not correct\nb) Is correct. The list entries showing benefits are ii and v\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-9",
        "number": "9",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.2",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is a good testing practice that applies to all software development lifecycles?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Each test level has specific and distinct test objectives"
          },
          {
            "key": "b",
            "text": "Test implementation and execution for a given test level should start during the corresponding development phase"
          },
          {
            "key": "c",
            "text": "Testers should start test design as soon as drafts of the relevant work products become available"
          },
          {
            "key": "d",
            "text": "Every dynamic testing activity has a corresponding static testing activity"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Each test level has specific and distinct test objectives as a different form of test object (e.g., single component and complete system) is tested at each test level and overlapping test objectives would lead to unnecessary duplication\nb) Is not correct. Test analysis and test design for a given test level should start during the corresponding development phase to facilitate early testing (e.g., acceptance test analysis and test design should begin during requirements analysis). Test implementation will generally start later, and test execution will start during the test level\nc) Is not correct. Test design for a given test level should start during the corresponding development phase to facilitate early testing, however test design (e.g., test case generation) needs to be based on an agreed test basis, not an early draft, otherwise significant test effort may be wasted on creating test cases for a design that later changes\nd) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to dynamic testing and static testing. There are some static testing activities (e.g., static analysis) for which there is no obvious corresponding dynamic testing activity",
        "rationaleImage": null
      },
      {
        "id": "D-10",
        "number": "10",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.3",
        "chapter": 2,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is an example of a test-first approach to development?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Behavior-Driven Development"
          },
          {
            "key": "b",
            "text": "Test Level Driven Development"
          },
          {
            "key": "c",
            "text": "Function-Driven Development"
          },
          {
            "key": "d",
            "text": "Performance-Driven Development"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Behavior-Driven Development (BDD) is a well-known example of a test-first approach to development\nb) Is not correct. Test Level Driven Development is not a correct example of a test-first approach to development\nc) Is not correct. Function-Driven Development is not a correct example of a test-first approach to development\nd) Is not correct. Performance-Driven Development is not a correct example of a test-first approach to development",
        "rationaleImage": null
      },
      {
        "id": "D-11",
        "number": "11",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.4",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be a challenge encountered when implementing DevOps?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Making sure that non-functional quality characteristics are not overlooked"
          },
          {
            "key": "b",
            "text": "Managing continuously changing test environments"
          },
          {
            "key": "c",
            "text": "The need for more manual testers with suitable experience"
          },
          {
            "key": "d",
            "text": "Setting up the test automation as part of the delivery pipeline"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. DevOps generally increases the visibility of non-functional quality characteristics, such as performance and reliability\nb) Is not correct. Automated processes like continuous integration/continuous delivery (CI/CD) used in DevOps facilitate stable test environments\nc) Is not correct. Automated processes like CI/CD used in DevOps generally reduce the need for manual testing\nd) Is correct. DevOps implementation can pose several risks and challenges, including the need to define and set up the delivery pipeline, introduce and maintain CI/CD tools, and establish and maintain test automation",
        "rationaleImage": null
      },
      {
        "id": "D-12",
        "number": "12",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.1.6",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following BEST describes retrospectives?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Retrospectives allow team members to identify other team members who did not fully contribute to achieving quality as required by the whole team approach"
          },
          {
            "key": "b",
            "text": "Retrospectives give testers an opportunity to identify activities that were successful so that these are retained when potential improvements are made in the future"
          },
          {
            "key": "c",
            "text": "Retrospectives are where agile team members are allowed to voice their concerns about management and customers in a blameless environment"
          },
          {
            "key": "d",
            "text": "Retrospectives give agile team members a forum where they focus on discussing the plan and technical decisions for the next iteration"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The benefits of retrospectives include team bonding and learning from sharing issues, and better collaboration between developers and testers through reviewing and improving working practices. Calling out individuals who a team member may feel did not fully contribute to achieving quality as required by the whole team approach will not contribute to this team bonding and collaboration\nb) Is correct. During the retrospective, the group discusses what aspects of the project were successful and should be retained, as well as areas that could be improved, and how to do so\nc) Is not correct. The benefits of retrospectives are based on increased effectiveness and efficiency through process improvements; they are not an opportunity to let off steam and criticize management and customers. Also, the test results are recorded, usually in the test completion report, so anything said in the meeting could be read by other stakeholders\nd) Is not correct. Retrospectives are meetings that are typically held at the end of an iteration where team members will focus on discussing quality-related issues that have occurred in the current iteration. They are not used for making plans or technical decisions for the next iteration; this would be done in the iteration planning meeting at the start of the next iteration",
        "rationaleImage": null
      },
      {
        "id": "D-13",
        "number": "13",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.2.2",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following tests is MOST likely to be performed as part of functional testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The test checks that the sort function puts the elements of the list or array in ascending order"
          },
          {
            "key": "b",
            "text": "The test checks whether the sort function completes sorting within one second of starting"
          },
          {
            "key": "c",
            "text": "The test checks how easily the sort function can be changed from sorting ascending to sorting descending"
          },
          {
            "key": "d",
            "text": "The test checks that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Checking that the sort function puts the elements of the list or array in ascending order is evaluating the functional correctness of the sort function, which is part of functional testing\nb) Is not correct. Assessing whether the sort function meets its non-functional requirement to complete within one second is part of testing its performance efficiency, which is part of non-functional testing\nc) Is not correct. Evaluating the ease with which the sort function can be modified from sorting ascending to sorting descending is testing its modifiability, a form of non-functional maintainability testing, which is part of non-functional testing\nd) Is not correct. Assessing that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture is testing its adaptability, a form of portability testing, which is part of non-functional testing",
        "rationaleImage": null
      },
      {
        "id": "D-14",
        "number": "14",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-2.3.1",
        "chapter": 2,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be a trigger that leads to maintenance testing of a currency exchange system?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The developers reported that changing the currency exchange system was difficult and the testers decided to check if this was true"
          },
          {
            "key": "b",
            "text": "The refund option of the currency exchange system was removed as it did not always repay the correct amount to customers"
          },
          {
            "key": "c",
            "text": "The agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system"
          },
          {
            "key": "d",
            "text": "The language support option of the currency exchange system was used to enable both English and local language currency transactions"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. Assuming that testers could check the ease of changing the currency exchange system then it would be done by maintainability testing rather than maintenance testing, so this is not a trigger for maintenance testing\nb) Is correct. A system modification (such as a fix or enhancement) is an example of a trigger for maintenance testing. The removal of the refund option of the currency exchange system was a fix that would lead to maintenance testing\nc) Is not correct. If the agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system, then this will result in them testing the new feature, and then they would perform regression testing. No maintenance testing is required in this situation\nd) Is not correct. Reconfiguration of the currency exchange system to support both the local language and English currency transactions is not a system modification, a change to the operational environment, or a system retirement, which are the three triggers for maintenance testing",
        "rationaleImage": null
      },
      {
        "id": "D-15",
        "number": "15",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.1.1",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following CANNOT be examined by static testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Contract"
          },
          {
            "key": "b",
            "text": "Test plan"
          },
          {
            "key": "c",
            "text": "Encrypted code"
          },
          {
            "key": "d",
            "text": "Test charter"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Most work products can be examined using some form of static testing, and a contract must be interpretable by humans and so could be reviewed, which is a form of static testing\nb) Is not correct. Most work products can be examined using some form of static testing, and a test plan must be interpretable by humans and so could be reviewed, which is a form of static testing\nc) Is correct. Most work products can be examined using some form of static testing; however it is not suitable for work products that are too complex for human interpretation and should not be analyzed by tools, and encrypted code is too complex for humans and if it is properly encrypted it will not be analyzable by most tools\nd) Is not correct. Most work products can be examined using some form of static testing, and a test charter must be interpretable by humans and so could be reviewed, which is a form of static testing",
        "rationaleImage": null
      },
      {
        "id": "D-16",
        "number": "16",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.1.2",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following statements about the value of static testing is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The defect types found by static testing are different from the defect types that can be found by dynamic testing"
          },
          {
            "key": "b",
            "text": "Dynamic testing can detect the defect types that can be found by static testing plus some additional defect types"
          },
          {
            "key": "c",
            "text": "Dynamic testing can identify some of the defects that can be found by static testing but not all of them"
          },
          {
            "key": "d",
            "text": "Static testing can identify the defect types that can be found by dynamic testing as well as some extra defect types"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Some defect types that can only be detected by static testing, such as unreachable code, design patterns not implemented as desired and defects in non-executable work products. Some defect types that can be found by both static testing and dynamic testing, such as a programming defect that can be observed by a reviewer in a code review and which causes an observable failure during dynamic testing. And some defect types that can only be detected by dynamic testing, such as performance issues or memory issues that can only be observed when executing the code or system.\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-17",
        "number": "17",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.2",
        "chapter": 3,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following descriptions of review activities:\n1. Detected anomalies are deliberated upon, and determinations are reached regarding their status, ownership, and any further steps needed\n2. Defects are recorded, and any needed updates are addressed prior to the acceptance of the work product\n3. Reviewers employ techniques to come up with suggestions and questions about the work product and to spot anomalies\n4. The objective of the review and its schedule are established to ensure a focused and efficient review\n5. Participants are provided with access to the item being reviewed\n\nWhich of the following is the CORRECT sequence in the review process of the activities that correspond to the descriptions?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "4 – 3 – 5 – 2 – 1"
          },
          {
            "key": "b",
            "text": "4 – 5 – 3 – 1 – 2"
          },
          {
            "key": "c",
            "text": "5 – 4 – 1 – 3 – 2"
          },
          {
            "key": "d",
            "text": "5 – 4 – 3 – 2 – 1"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "The five listed descriptions and the corresponding review process activities are:\n1. This describes part of the ‘communication and analysis’ activity\n2. This describes part of the ‘fixing and reporting’ activity\n3. This describes part of the ‘individual review’ activity\n4. This describes part of the ‘planning’ activity\n5. This describes part of the ‘review initiation’ activity\n\nThe generic review process from ISO/IEC 20246, which is outlined in the syllabus, comprises the following activities in this logical order:\n- Planning (4)\n- Review initiation (5)\n- Individual review (3)\n- Communication and analysis (1)\n- Fixing and reporting (2)\n\nThus:\na) Is not correct\nb) Is correct. The correct sequence of activities is: 4 – 5 – 3 – 1 – 2\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-18",
        "number": "18",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-3.2.3",
        "chapter": 3,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which participant in the review process is responsible for ensuring that the review meetings run effectively and that everyone at the meetings can voice their opinions freely?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Manager"
          },
          {
            "key": "b",
            "text": "Moderator"
          },
          {
            "key": "c",
            "text": "Chairperson"
          },
          {
            "key": "d",
            "text": "Review Leader"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The manager is responsible for deciding what needs to be reviewed and allocating resources, such as staff and time, for the review\nb) Is correct. The moderator (or facilitator) is responsible for ensuring that the review meetings run effectively, including managing time, mediating discussions, and creating a safe environment where everyone can voice their opinions freely\nc) Is not correct. The chairperson is not a recognized role in reviews\nd) Is not correct. The review leader is responsible for overseeing the review process, such as selecting the review team members, scheduling review meetings, and ensuring that the review is completed successfully",
        "rationaleImage": null
      },
      {
        "id": "D-19",
        "number": "19",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.1.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "You perform system testing of an e-commerce web application and are provided with the following requirement:\n\nREQ 05-017. If the total cost of purchases exceeds $100, the customer gets a 5% discount on subsequent purchases. Otherwise, the customer does not receive a discount.\n\nWhich test techniques will be MOST helpful in designing test cases based on this requirement?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "White-box test techniques"
          },
          {
            "key": "b",
            "text": "Black-box test techniques"
          },
          {
            "key": "c",
            "text": "Experience-based test techniques"
          },
          {
            "key": "d",
            "text": "Risk-based test techniques"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. The document does not refer to the test object’s internal structure but specifies the desired behavior of the test object. Therefore, white-box test techniques will not be helpful in designing test cases\nb) Is correct. The document is a requirement that specifies the desired behavior of the test object. Therefore, the most suitable test techniques in this case are the black-box test techniques (e.g., Boundary Value Analysis or Decision Table Testing)\nc) Is not correct. Although experience-based test techniques can be used to design test cases based on this document, black-box test techniques will be more suitable. The document describes a precise business rule and, in addition, wording like \"exceeds $100\" suggests the existence of important equivalence partition boundaries that should be tested using black-box test techniques like Boundary Value Analysis\nd) Is not correct. Risk-based test techniques are not a recognized type of test technique",
        "rationaleImage": null
      },
      {
        "id": "D-20",
        "number": "20",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.1",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 2,
        "stem": "The system for selling cinema tickets calculates the discount type based on the client’s birth year (BY) and on the current year (CY) as follows:\n\nLet D be the difference between CY and BY, that is, D = CY – BY\n- If D < 0 then print the error message “birth year cannot be greater than current year”\n- If 0 ≤ D < 18 then apply the student discount\n- If 18 ≤ D < 65 then apply no discount\n- If D ≥ 65 then apply the pensioner discount\n\nYour test suite already contains two test cases:\n- BY = 1990, CY = 2020, expected result: no discount\n- BY = 2030, CY = 2029, expected result: print the error message\n\nWhich of the following test data sets should be added to achieve full valid equivalence partitioning coverage for the discount type?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "BY = 2001, CY = 2065"
          },
          {
            "key": "b",
            "text": "BY = 1900, CY = 1965"
          },
          {
            "key": "c",
            "text": "BY = 1965, CY = 1900"
          },
          {
            "key": "d",
            "text": "BY = 2011, CY = 2029"
          },
          {
            "key": "e",
            "text": "BY = 2000, CY = 2000"
          }
        ],
        "correctAnswers": [
          "b",
          "e"
        ],
        "rationale": "There are two equivalence partitions that are not yet covered, which correspond to “student discount” and “pensioner discount”.\n\na) Is not correct. CY – BY = 64, so these inputs correspond to the already covered “no discount” partition\nb) Is correct. CY – BY = 65, so these inputs correspond to a partition that is not yet covered (“pensioner discount”)\nc) Is not correct. CY – BY = –65, so these inputs correspond to the already covered “error message” partition\nd) Is not correct. CY – BY = 18, so these inputs correspond to the already covered “no discount” partition\ne) Is correct. CY – BY = 0, so these inputs correspond to a partition that is not yet covered (“student discount”)",
        "rationaleImage": null
      },
      {
        "id": "D-21",
        "number": "21",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.2",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are testing a temperature control system for a horticultural cold storage facility. The system receives the temperature (in full degrees Celsius) as the input. If the temperature is between 0 and 2 degrees inclusive, the system displays the message “temperature OK”. For lower temperatures, the system displays the message \"temperature too low\" and for higher temperatures it displays the message “temperature too high”.\n\nUsing two-value boundary value analysis, which of the following sets of test inputs provides the highest level of boundary value coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "–1, 3"
          },
          {
            "key": "b",
            "text": "0, 2"
          },
          {
            "key": "c",
            "text": "–1, 0, 2, 3"
          },
          {
            "key": "d",
            "text": "–2, 0, 2, 4"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "There are three equivalence partitions: {…, –2, –1}, {0, 1, 2}, {3, 4, …}.\nFor 2-value BVA all the boundary values for all the equivalence partitions must be covered.\nThe boundary values are –1 (for the “temperature too low” partition), 0, 2 (for the “temperature OK” partition) and 3 (for the “temperature too high” partition).\n\nThus:\na) Is not correct\nb) Is not correct\nc) Is correct. The correct option is: –1, 0, 2, 3\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-22",
        "number": "22",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are designing test cases based on the following decision table.\n\n| | R1 | R2 | R3 | R4 | R5 | R6 | R7 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| C1: Age | 0-18 | 19-65 | 19-65 | >65 | 0-18 | 19-65 | >65 |\n| C2: Experience | - | 0-4 | >4 | - | - | - | - |\n| C3: Registered? | NO | NO | NO | NO | YES | YES | YES |\n| Category | A | A | B | B | B | D | C |\n\nSo far you have designed the following test cases:\n- TC1: 19-year-old, unregistered man with no experience; expected result: category A\n- TC2: 65-year-old, unregistered woman with 5 years of experience; expected result: category B\n- TC3: 66-year-old, registered man with no experience; expected result: category C\n- TC4: 65-year-old, registered woman with 4 years of experience; expected result: category D\n\nWhich of the following test cases, when added to the existing set of test cases, will increase the decision table coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "66-year-old, unregistered man with no experience; expected result: category B"
          },
          {
            "key": "b",
            "text": "55-year-old, unregistered woman with 2 years of experience; expected result: category A"
          },
          {
            "key": "c",
            "text": "19-year-old, registered woman with 5 years of experience; expected result: category D"
          },
          {
            "key": "d",
            "text": "No additional test case can increase the already achieved decision table coverage"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Test cases TC1, TC2, TC3 and TC4 cover, respectively, rules R2, R3, R7 and R6 in the decision table.\n\na) Is correct. The conditions “66-year-old”, “unregistered” and “no experience” match rule R4, which is not covered by the existing test cases, so after adding this test case, the decision table coverage will increase\nb) Is not correct. The conditions “55-year-old”, “unregistered” and “2 years of experience” match rule R2, already covered by TC1. So adding this test case will not increase the coverage\nc) Is not correct. The conditions “19-year-old”, “registered” and “5 years of experience” match rule R6, already covered by TC4. So adding this test case will not increase the coverage\nd) Is not correct. The existing test cases cover only 4 out of 7 columns of the decision table. The coverage can be increased by adding test cases that cover yet uncovered columns, that is, R1, R4 and R5",
        "rationaleImage": null
      },
      {
        "id": "D-23",
        "number": "23",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.2.4",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You are applying state transition testing to the hotel room reservation system modeled by the following state transition table, with 4 states and 5 different events:\n\n| State / Events | Available | NotAvailable | ChangeRoom | Cancel | Pay |\n| --- | --- | --- | --- | --- | --- |\n| S1: Requesting | S2 | S3 | | | |\n| S2: Confirmed | | | S1 | S4 | S4 |\n| S3: Waiting list | S2 | | | S4 | |\n| S4: End | | | | | |\n\nAssuming all test cases start in the ‘Requesting’ state, which of the following test cases, represented as sequences of events, achieves the highest valid transitions coverage?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "NotAvailable, Available, ChangeRoom, NotAvailable, Cancel"
          },
          {
            "key": "b",
            "text": "Available, ChangeRoom, NotAvailable, Available, Pay"
          },
          {
            "key": "c",
            "text": "Available, ChangeRoom, Available, ChangeRoom, NotAvailable"
          },
          {
            "key": "d",
            "text": "NotAvailable, Cancel, ChangeRoom, Available, Pay"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "a) Is not correct. This sequence of five events covers 4 different valid transitions (both “NotAvailable” events correspond to the same transition between S1 and S3). This test case covers 4 out of 7 valid transitions\nb) Is correct. This sequence of five events covers 5 different transitions (the first “Available” event corresponds to a transition between S1 and S2, and the second “Available” event corresponds to a transition between S3 and S2, so two different transitions are covered). This test case covers 5 out of 7 valid transitions and achieves the highest valid transitions coverage\nc) Is not correct. This sequence of five events covers 3 different transitions (both “Available” events correspond to the same transition from S1 to S2; both “ChangeRoom” events correspond to the same transition from S2 to S1). This test case covers 3 out of 7 valid transitions\nd) Is not correct. This sequence of five events does not represent a feasible test case, because after “Cancel” the system ends up in the End state and no further valid transitions can be executed",
        "rationaleImage": null
      },
      {
        "id": "D-24",
        "number": "24",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Your test suite S for a program P achieves 100% statement coverage. It consists of three test cases, each of which achieves 50% statement coverage.\n\nWhich of the following statements is CORRECT?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Executing S will cause all possible failures in P"
          },
          {
            "key": "b",
            "text": "S achieves 100% branch coverage for P"
          },
          {
            "key": "c",
            "text": "Every executable statement in P containing a defect has been run at least once during the execution of S"
          },
          {
            "key": "d",
            "text": "After removing one test case from S, the remaining two test cases will still achieve 100% statement coverage"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. A statement with a defect, when executed, does not have to cause a failure. For example, a statement x := y / z will cause a failure only when z equals 0\nb) Is not correct. 100% statement coverage does not guarantee 100% branch coverage. For example, a test case with x=0 for the code\n```\n1. IF (x=0) THEN\n2.   A;\n3. ENDIF\n```\nachieves 100% statement coverage but does not cover the branch from 1 to 3\nc) Is correct. 100% statement coverage means that each executable statement was executed at least once\nd) Is not correct. The removed test case may provide coverage of some statements that are not covered by either of the other two test cases, in which case the remaining two test cases together will not achieve 100% statement coverage",
        "rationaleImage": null
      },
      {
        "id": "D-25",
        "number": "25",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.3.3",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Why does white-box testing facilitate defect detection even when the software specification is vague, outdated or incomplete?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test cases are designed based on the structure of the test object rather than the specification"
          },
          {
            "key": "b",
            "text": "For each white-box test technique the coverage can be well-defined and easily measured"
          },
          {
            "key": "c",
            "text": "White-box test techniques are very well designed to detect omissions in the requirements"
          },
          {
            "key": "d",
            "text": "White-box test techniques can be used in both static testing and dynamic testing"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. A fundamental strength that all white-box test techniques share is that the entire software implementation is taken into account during testing, which facilitates defect detection even when the software specification is vague, outdated or incomplete. This means white-box testing can find defects such as an extra feature added to the code (either accidentally or deliberately) that is not supposed to be there, which black-box testing cannot detect\nb) Is not correct. The fact that the coverage can be precisely defined is not the right reason. The achieved level of coverage would have much more impact than the possibility to measure the coverage\nc) Is not correct. If the software does not implement one or more requirements, white-box testing is unlikely to detect the resulting defects of omission\nd) Is not correct. While this is true, this is not the right answer, because there is no connection between the capability to be used in both static testing and dynamic testing and the claim that white-box testing facilitates defect detection with poor specifications",
        "rationaleImage": null
      },
      {
        "id": "D-26",
        "number": "26",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT anticipated by the tester while applying error guessing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The developer misunderstood the formula in the user story for calculating the interest"
          },
          {
            "key": "b",
            "text": "The developer wrote “FA = A*(1+IR^N)” instead of “FA = A*(1+IR)^N” in the source code"
          },
          {
            "key": "c",
            "text": "The developer missed the seminar on new compound interest rate legislation"
          },
          {
            "key": "d",
            "text": "The accuracy of the interest calculated by the system is not precise enough"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "Error guessing is about anticipating the errors, defects and failures based on the tester’s knowledge.\n\na) Is not correct. This is an example of anticipating the developer’s error\nb) Is not correct. This is an example of anticipating the defect\nc) Is correct. This is an example of a potential root cause of a defect, which is neither an error, defect nor failure, and difficult for the tester to anticipate\nd) Is not correct. This is an example of anticipating a failure, perhaps based on experience of previous systems in this application domain",
        "rationaleImage": null
      },
      {
        "id": "D-27",
        "number": "27",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.4.2",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is true about exploratory testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Test cases are designed before the exploratory testing session starts"
          },
          {
            "key": "b",
            "text": "The tester can perform test execution, but cannot perform test design"
          },
          {
            "key": "c",
            "text": "Exploratory testing results are good predictors of the number of remaining defects"
          },
          {
            "key": "d",
            "text": "During exploratory testing the tester may use black-box test techniques"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. In exploratory testing, test cases are usually created during the exploratory testing session, alongside test analysis, test implementation and test execution\nb) Is not correct. In exploratory testing, tests are simultaneously designed, executed, and evaluated while the tester learns about the test object\nc) Is not correct. Exploratory test results depend heavily on the tester’s experience. So, even if the test results of exploratory testing can be used as a predictor of risk and used to assess whether there will be fewer or more defects, compared to the previous exploratory testing session, they are not a good example of reliable defect prediction models that can predict the number of remaining defects\nd) Is correct. During exploratory testing, the testers can use any test techniques that they find useful",
        "rationaleImage": null
      },
      {
        "id": "D-28",
        "number": "28",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.1",
        "chapter": 4,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which collaborative user story writing practice enables the team to achieve a collective understanding of what needs to be delivered?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Planning poker, so that a team can achieve consensus on the effort needed to implement a user story"
          },
          {
            "key": "b",
            "text": "Reviews, so that a team can detect inconsistencies and contradictions in a user story"
          },
          {
            "key": "c",
            "text": "Iteration planning, so that user stories with the highest business value for a customer can be prioritized for implementation"
          },
          {
            "key": "d",
            "text": "Conversation, so that team members can understand how the software will be used"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Planning poker can estimate effort for a user story that is already written. It does not help in understanding what should be delivered\nb) Is not correct. Reviews are not a collaborative user story writing practice\nc) Is not correct. Iteration planning is a project-related practice, used to plan the work, not to understand what needs to be delivered\nd) Is correct. Conversation explains how the software will be used and often allows the team to define meaningful acceptance criteria, thus obtaining a shared vision of what should be delivered",
        "rationaleImage": null
      },
      {
        "id": "D-29",
        "number": "29",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-4.5.3",
        "chapter": 4,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "You have just started designing test cases for the following user story.\n\nAs a customer,\nI want to be able to filter search results by price range, so that I can find products within my budget more easily.\nAcceptance criteria:\n1. The filter should work for all versions of the application from version 3.0 upwards\n2. The filter should allow the customer to set a price range with a minimum and a maximum price\n3. The search results should update dynamically as the customer adjusts the price range filter\n\nIn all test cases the precondition is as follows: there are only two products available, products A and B. Product A costs $100 and product B costs $110.\n\nWhich of the following is the BEST example of a test case for this user story?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Enter webpage and set filter to show prices between $90 and $100. Expected result: results show product A only. Set maximum price to $110. Expected result: results now include both products A and B"
          },
          {
            "key": "b",
            "text": "Enter webpage. Expected result: the default minimum and maximum prices are $100 and $110 respectively. Add product C to stock, with price $120. Refresh the client’s webpage. Expected result: the default maximum price changes to $120"
          },
          {
            "key": "c",
            "text": "Enter webpage and set filter to show prices between $90 and $115. Expected result: results show both products A and B. Change currency from USD to EUR. Expected result: the filter range changes correctly to EUR values, according to the current exchange rate"
          },
          {
            "key": "d",
            "text": "Enter webpage with three different browsers: Edge, Chrome and Opera. In each browser set filter between $90 and $110. Expected result: results include both products A and B and the results layout is the same in all three browsers"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. This test case is related to acceptance criteria 2 and 3, because we check if we can set price range (acceptance criterion 2) and if the results update dynamically after adjusting the price range filter (acceptance criterion 3)\nb) Is not correct. This test case is not related to any of the acceptance criteria. It checks if the filter dynamically sets the default minimum and maximum price range, and not that a customer can do it\nc) Is not correct. This test case is not related to any of the acceptance criteria. It checks the currency exchange feature, which is not discussed in this user story\nd) Is not correct. This test case is not related to any of the acceptance criteria. It checks the application’s compatibility with different browsers, which is not discussed in this user story",
        "rationaleImage": null
      },
      {
        "id": "D-30",
        "number": "30",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.3",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which of the following BEST define EXIT criteria in a testing project?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Budget is approved"
          },
          {
            "key": "b",
            "text": "Budget runs out"
          },
          {
            "key": "c",
            "text": "Test basis is available"
          },
          {
            "key": "d",
            "text": "Test cases achieved at least 80% statement coverage"
          },
          {
            "key": "e",
            "text": "All test analysts are ISTQB certified at the Foundation Level"
          }
        ],
        "correctAnswers": [
          "b",
          "d"
        ],
        "rationale": "a) Is not correct. The approval of the budget is an example of an entry criterion. It would make no sense to approve the budget for some activity that has already been done\nb) Is correct. Running out of budget can be viewed as a valid exit criterion\nc) Is not correct. Availability of resources is an example of an entry criterion for testing\nd) Correct. Coverage is a measure of thoroughness, so it is a typical exit criterion\ne) Is not correct. This is an example of an entry criterion, checked before the project starts",
        "rationaleImage": null
      },
      {
        "id": "D-31",
        "number": "31",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.4",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "The team wants to estimate the time needed for one tester to execute four test cases for a software component. The team has gathered the following measures of the effort used to execute a single test case:\n- Best-case scenario: 1 hour\n- Worst-case scenario: 8 hours\n- Most likely scenario: 3 hours\n\nGiven that the three-point estimation technique is being used, what is the final estimate of the time needed to execute all four test cases?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "14 hours"
          },
          {
            "key": "b",
            "text": "3.5 hours"
          },
          {
            "key": "c",
            "text": "16 hours"
          },
          {
            "key": "d",
            "text": "12 hours"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "Using the three-point estimation technique, the final estimate (E) is calculated as:\nE = (a + 4*m + b) / 6,\nwhere a is the most optimistic estimate, m is the most likely estimate, and b is the most pessimistic estimate.\n\nThus:\na) Is correct. In this case, the estimate for executing a single test case is:\nE = (1h + 4*3h + 8h) / 6 = 3.5 hours\nSo, the total time needed for the tester to execute 4 test cases is:\n3.5h * 4 = 14 hours\nb) Is not correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-32",
        "number": "32",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.5",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "The table shows the traceability matrix from test cases to requirements. “X” means that a given test case covers the corresponding requirement.\n\n| | Req1 | Req2 | Req3 | Req4 | Req5 | Req6 | Req7 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| TC1 | X | | X | X | | | X |\n| TC2 | X | | | | X | | X |\n| TC3 | | | | | X | X | |\n| TC4 | | X | | | | | |\n\nYou want to prioritize the test cases following the additional coverage prioritization technique.\n\nYou execute all four test cases.\n\nWhich test case should be executed as the LAST one?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "TC1"
          },
          {
            "key": "b",
            "text": "TC2"
          },
          {
            "key": "c",
            "text": "TC3"
          },
          {
            "key": "d",
            "text": "TC4"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "TC1 achieves the highest coverage (4/7 – Req1, Req3, Req4 and Req7), so should be executed first.\nReq2, Req5 and Req6 are still not covered.\nThe next test case that achieves the highest additional coverage of the remaining requirements is TC3, covering 2 out of these 3 requirements (Req5 and Req6). So, TC3 should be executed as the second one.\nNow the only requirement still not covered is Req2, which is covered by TC4. Therefore, TC4 should be executed as the third test case.\nSo, the last test case executed will be TC2.\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-33",
        "number": "33",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.1.7",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "How can the testing quadrants be beneficial for testing?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "They help in test planning by dividing the test process into four phases, corresponding to the four basic test levels: component, integration, system, and acceptance testing"
          },
          {
            "key": "b",
            "text": "They help in assessing the high-level coverage (e.g., requirements coverage) based on low-level coverage (e.g., code coverage)"
          },
          {
            "key": "c",
            "text": "They help non-technical stakeholders to understand the different test types and that some test types are more relevant to certain test levels than others"
          },
          {
            "key": "d",
            "text": "They help agile teams to develop a communication strategy based on classifying people according to four basic psychological types, and on modelling the relations between them"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Testing quadrants have nothing to do with describing the relationships between test levels\nb) Is not correct. Testing quadrants cannot help in assessing any type of coverage\nc) Is correct. Testing quadrants allow managers and other stakeholders to understand the relationships between test types, the activities they support (team support or product critique), and the viewpoint they are focused on (business- or technology-facing)\nd) Is not correct. Testing quadrants is not a psychological model",
        "rationaleImage": null
      },
      {
        "id": "D-34",
        "number": "34",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.2.1",
        "chapter": 5,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "For a given risk, its risk level is $1,000 and its risk likelihood is estimated as 50%.\n\nWhat is the risk impact?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "$500"
          },
          {
            "key": "b",
            "text": "$2,000"
          },
          {
            "key": "c",
            "text": "$50,000"
          },
          {
            "key": "d",
            "text": "$200"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Risk assessment can use a quantitative or qualitative approach, or a mix of them. In the quantitative approach the risk level is calculated as the multiplication of risk likelihood and risk impact. So, Risk level = Risk likelihood * Risk impact\nThen, Risk impact = Risk level / Risk likelihood.\nIn our case, Risk impact = $1,000 / 50% = $1,000 / 0.5 = $2,000.\n\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-35",
        "number": "35",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.2.2",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 2,
        "stem": "Which of the following are product risks?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Scope creep"
          },
          {
            "key": "b",
            "text": "Poor architecture"
          },
          {
            "key": "c",
            "text": "Cost-cutting"
          },
          {
            "key": "d",
            "text": "Poor tool support"
          },
          {
            "key": "e",
            "text": "Too long response time"
          }
        ],
        "correctAnswers": [
          "b",
          "e"
        ],
        "rationale": "a) Is not correct. Scope creep is an example of a project risk related to technical issues\nb) Is correct. Poor architecture is an example of a product risk since it refers to a product characteristic\nc) Is not correct. Cost-cutting is an example of a project risk, related to organizational issues\nd) Is not correct. Poor tool support is an example of a project risk related to technical issues\ne) Is correct. Response time that is too long is an example of a product risk since it refers to a product characteristic",
        "rationaleImage": null
      },
      {
        "id": "D-36",
        "number": "36",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.3.2",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Which of the following is NOT a valid purpose for a test report?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Tracking test progress and identifying areas that require further attention"
          },
          {
            "key": "b",
            "text": "Providing information on the tests executed, their results, and defects found"
          },
          {
            "key": "c",
            "text": "Providing information about each defect, such as the steps to reproduce it"
          },
          {
            "key": "d",
            "text": "Providing information on testing planned for the next period"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. Tracking test progress and identifying areas that require further attention is an example of supporting the ongoing control of testing. This is one of the purposes of test reports\nb) Is not correct. Providing information on the tests executed, their test results, and any defects found is an example of summarizing the test activities performed at a given test level. This is one of the purposes of test reports\nc) Is correct. Providing information about defects is the purpose of a defect report, not a test report\nd) Is not correct. Providing information on testing planned for the next period is one of the purposes of test reports",
        "rationaleImage": null
      },
      {
        "id": "D-37",
        "number": "37",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.4.1",
        "chapter": 5,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "The user reported a software failure. An engineer from the support team asked the user for the software version number where the failure was observed. Based on the version number, the team reassembled all the files that made up the release. This later allowed a developer to perform analysis, find the defect, and fix it.\n\nWhich of the following enabled the above activity to be performed by the team?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Risk management"
          },
          {
            "key": "b",
            "text": "Test monitoring and control"
          },
          {
            "key": "c",
            "text": "Whole team approach"
          },
          {
            "key": "d",
            "text": "Configuration management"
          }
        ],
        "correctAnswers": [
          "d"
        ],
        "rationale": "a) Is not correct. Risk management consists of risk analysis and risk control. Neither of these activities supports the reassembly of the files that made up the release, because these activities deal with risks, not with configuration items\nb) Is not correct. Test monitoring is concerned with gathering information about testing. This information is used to assess test progress and to measure whether the exit criteria or the test tasks associated with the exit criteria are satisfied, such as meeting the targets for coverage of product risks, requirements, or other acceptance criteria. Test control uses the information from test monitoring to provide, in the form of control directives, guidance and the necessary corrective actions to achieve the most effective and efficient testing. None of these activities deal with the management of configuration items\nc) Is not correct. The whole team approach builds on the tester’s skill to work effectively in a team context and to contribute positively to the team goals. So, it focuses on team-related issues, not on configuration items\nd) Is correct. Configuration management provides a discipline for identifying, controlling, and tracking work products. Configuration management keeps a record of changed configuration items when a new baseline is created. Using configuration management, it is possible to revert to a previous baseline in order to reproduce previous test results",
        "rationaleImage": null
      },
      {
        "id": "D-38",
        "number": "38",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-5.5.1",
        "chapter": 5,
        "kLevel": "K3",
        "selectCount": 1,
        "stem": "Consider the following defect report for a Book Lending System.\n\nDefect ID: 001 | Title: Unable to Return a Book |\nSeverity: High | Priority: |\nEnvironment: Windows 10, Google Chrome\n\nDescription: When attempting to return a book using the Book Return feature, the system does not register the return and the book remains checked out to the user.\n\nSteps to Reproduce:\nLogin to the Book Lending System as a user who has checked out a book.\nClick on the \"Book Return\" button for the book that has been checked out.\nSystem does not register the return and the book remains checked out.\n\nExpected Result: The book should be returned and no longer appear as checked out to the user.\nActual Result: The book remains checked out to the user and is not registered as returned in the system.\n\nAttachments: [empty list]\n\nWhich of the following is MOST likely to help the developer reproduce the failure quickly?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "Adding information about which users and which books the failure affects to the “Description” section"
          },
          {
            "key": "b",
            "text": "Filling in the missing value for the “Priority” field"
          },
          {
            "key": "c",
            "text": "Adding memory dumps and database snapshots taken after each step described in the “Steps to Reproduce” section to the “Attachments” section."
          },
          {
            "key": "d",
            "text": "Repeating the same test case for different environments and writing defect reports for each of them separately"
          }
        ],
        "correctAnswers": [
          "a"
        ],
        "rationale": "a) Is correct. Adding this information allows the developer to use the same input data, so it is more likely they will be able to reproduce the failure quickly and so identify the defect faster\nb) Is not correct. Adding the value of Priority will not help in reproducing the defect itself\nc) Is not correct. Although some of this information may be of value, adding the memory dumps and database snapshots after each step will be too much, because most of these artefacts will contain useless information for the developer, and make the defect report less readable. It will also require the developer to spend a lot of time analyzing this information, which will lengthen the repair process\nd) Is not correct. The question was about helping the developer to reproduce the failure for a specific environment configuration",
        "rationaleImage": null
      },
      {
        "id": "D-39",
        "number": "39",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.1.1",
        "chapter": 6,
        "kLevel": "K2",
        "selectCount": 1,
        "stem": "Given the following test tool categories:\ni. Collaboration tools\nii. DevOps tools\niii. Management tools\niv. Non-functional testing tools\nv. Test design and implementation tools\n\nTools from which of the categories are MOST likely to facilitate test execution?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "i, v"
          },
          {
            "key": "b",
            "text": "ii, iv"
          },
          {
            "key": "c",
            "text": "i, iii, v"
          },
          {
            "key": "d",
            "text": "ii, iii, iv"
          }
        ],
        "correctAnswers": [
          "b"
        ],
        "rationale": "Considering each of the listed tool categories:\ni. Collaboration tools – facilitate communication. Communication does not include the facilitation of test execution\nii. DevOps tools - support the DevOps delivery pipeline, workflow tracking, automated build process(es) and CI/CD. The delivery pipeline and CI/CD both include the facilitation of test execution, such as component testing for CI\niii. Management tools – increase the test process efficiency by facilitating management of the SDLC, requirements, tests, defects and configuration. The management of these items does not include the facilitation of test execution\niv. Non-functional testing tools – allow the tester to perform non-functional testing that is difficult or impossible to perform manually. Non-functional testing can include both static testing and dynamic testing, including test execution\nv. Test design and implementation tools – facilitate generation of test cases, test data and test procedures. The generation of this testware does not include the facilitation of test execution\n\nThus:\na) Is not correct\nb) Is correct. Both DevOps tools (ii) and Non-functional testing tools (iv) facilitate test execution\nc) Is not correct\nd) Is not correct",
        "rationaleImage": null
      },
      {
        "id": "D-40",
        "number": "40",
        "isAppendix": false,
        "points": 1,
        "lo": "FL-6.2.1",
        "chapter": 6,
        "kLevel": "K1",
        "selectCount": 1,
        "stem": "Which of the following is MOST likely to be a risk of test automation?",
        "image": null,
        "options": [
          {
            "key": "a",
            "text": "The detection of additional high-severity defects"
          },
          {
            "key": "b",
            "text": "Providing measures that are too complicated for humans to derive"
          },
          {
            "key": "c",
            "text": "Incompatibility with the development platform"
          },
          {
            "key": "d",
            "text": "Substantially reduced test execution times"
          }
        ],
        "correctAnswers": [
          "c"
        ],
        "rationale": "a) Is not correct. The detection of additional high-severity defects would be a benefit of test automation, rather than a risk\nb) Is not correct. The provision of measures that are too complicated for humans to derive themselves is normally considered to be a benefit of test automation\nc) Is correct. If the test automation is incompatible with the development platform, then it will not be able to integrate them, and, for instance, pass test inputs to the test object and receive test results from the test object\nd) Is not correct. Substantially reduced test execution times would normally be considered a benefit that is provided by test automation",
        "rationaleImage": null
      }
    ]
  }
];
