// What each Lab Notes screenshot shows, for people using a screen reader and for
// anyone whose image fails to load. Say what the image proves, not how it looks.
// Every screenshot needs a line here: `npm test` fails without one.
export const screenshotAlt: Record<string, string> = {
  'PersonalOps/PO26.webp':
    'CI log: pnpm audit fails on a high severity denial of service flaw in body-parser, pulled in through express. 6 vulnerabilities found, exit code 1.',
  'GRC/interview-notes-vs-my-notes.webp':
    'Interview quotes from two staff on the left, and my notes on the right marking which statements the evidence supports and which it contradicts.',
  'GRC/supplier-notice-no-reply-no-tra.webp':
    'An email from PayrollPlus saying a sub-processor in Mumbai will get access to payroll data. No reply or approval is logged, and there are 0 signed transfer risk assessments.',
  'GRC/access-export-scanpro-no-mfa.webp':
    'Access export filtered to supplier ScanPro: three enabled accounts, all with MFA set to No and approved by S. Okafor.',
  'GRC/payrollplus-clause-72-hours.webp':
    'Contract clause 14.2: PayrollPlus must report a security incident within 72 hours of becoming aware of it.',
  'GRC/payrollplus-incident-row.webp':
    'Incident log row: PayrollPlus emailed a payroll file covering 31 employees to the wrong recipient. The dates run from 6 May to 30 June 2026.',
  'GRCLite/fake-key-pr-only-secrets-red.webp':
    'Pull request with a fake AWS key: the secrets check fails, the other five required checks pass, and merging is blocked.',
  'GRCLite/harmless-pr-all-green.webp':
    'Pull request with a harmless README change: all 6 checks pass and it can be merged.',
  'SecureExpenseClaims/SEC90.webp':
    'The expense app signed in as Manny, with a $500 transport claim waiting for approval.',
  'SecureExpenseClaims/SEC87.webp':
    'Log query results showing two audit lines: a claim submitted at 1:32 am UTC and approved by a different user a minute later.',
  'SecureExpenseClaims/SEC88.webp':
    'The detection query run on test data. It returns one row: claim-2 was decided by mgr-1 when the expected manager was mgr-2.',
  'SecureExpenseClaims/SEC89.webp':
    "Sentinel analytics page with one active, high severity rule: approval or rejection by someone who isn't the employee's manager.",
  'SecureExpenseClaims/SEC91.webp':
    'Incident queue showing 0 incidents and a flat line on the alerts chart.',
  'SecureExpenseClaims/SEC92.webp':
    'A diagnostic version of the query. Its verdict for the one approval is that the manager matches, so the rule was right to stay quiet.',
  'SecureExpenseClaims/SEC93.webp':
    "Incident queue showing 1 medium severity incident: approval or rejection soon after the employee's manager changed.",
  'SecureExpenseClaims/SEC83.webp':
    'A draft claim with a PDF receipt attached and a 409 error in red under the upload box.',
  'SecureExpenseClaims/SEC84.webp':
    "Alice's draft claim for $1,234 with a PDF receipt attached and no error showing.",
  'SecureExpenseClaims/SEC85.webp':
    "Browser save dialog offering a file name that starts with receipt- and the receipt's ID, not the name it was uploaded with.",
  'SecureExpenseClaims/SEC86.webp':
    'The same draft claim, now with a 409 error in red under the receipt.',
  'SecureExpenseClaims/SEC78.webp':
    'Container log with a 403 from storage: AuthorizationPermissionMismatch, the request is not authorised with this permission.',
  'SecureExpenseClaims/SEC79.webp':
    'Defender for Storage page on the storage account reading "Enablement in progress", with on-upload malware scanning still pending.',
  'SecureExpenseClaims/SEC80.webp':
    'Blob index tags on a receipt: malware scan result "No threats found", with the scan time.',
  'SecureExpenseClaims/SEC81.webp':
    'A receipt blob with empty index tags, so it has no malware scan result.',
  'SecureExpenseClaims/SEC82.webp':
    'The app refusing to open a receipt: a 409 error in red under the draft claim.',
  'PersonalOps/PO24.webp':
    'The dashboard: spending by category as bars, led by housing at $409.80, and monthly totals from May to October.',
  'PersonalOps/PO25.webp':
    'Attack test run: 10 of 11 pass. The failure is the test that hostile text in a payee, category or budget name is never treated as markup.',
  'SecureExpenseClaims/SEC75.webp':
    'Defender recommendations: six are completed and one is still open, which asks for Defender on the PostgreSQL server.',
  'SecureExpenseClaims/SEC76.webp':
    'Blob index tags on eicar.txt, the standard antivirus test file: malware scan result "Malicious".',
  'SecureExpenseClaims/SEC77.webp':
    'Defender alerts list with one active, high severity alert for a malicious blob uploaded to the storage account.',
  'SecureExpenseClaims/SEC66.webp':
    'Terminal: a script assigns eight policies in Audit mode, and the Azure CLI then lists seven of them.',
  'SecureExpenseClaims/SEC67.webp':
    'Azure Policy page listing 8 assignments, covering storage, Postgres, Container Apps and allowed locations.',
  'SecureExpenseClaims/SEC68.webp':
    'Policy compliance list: all eight assignments are compliant at 100%.',
  'SecureExpenseClaims/SEC69.webp':
    'Azure error: the storage account update was disallowed by policy, with my own message pointing to docs/policy.md.',
  'SecureExpenseClaims/SEC70.webp':
    'Azure error naming the policy that blocked the change: storage-no-public-blobs.',
  'SecureExpenseClaims/SEC71.webp':
    'Azure error naming the policy that blocked the change: storage-restrict-network.',
  'SecureExpenseClaims/SEC72.webp':
    "Azure error: the API's ingress update was blocked by the containerapp-https-only policy.",
  'SecureExpenseClaims/SEC73.webp':
    'Azure error: a new storage account was blocked by two policies, storage-restrict-network and allowed-locations.',
  'SecureExpenseClaims/SEC74.webp':
    "Terraform apply fails with 403 Forbidden: the pipeline's identity is not allowed to write policy assignments.",
  'PersonalOps/PO21.webp':
    'Terminal: a request with broken JSON and no token gets 401 Unauthorized, and one with a forged Host header gets 403.',
  'PersonalOps/PO22.webp':
    'Server log with two "mcp auth failed" lines, one counting 1 failure and the next counting 4.',
  'PersonalOps/PO19.webp':
    'Healthchecks.io email: personal-ops is DOWN because its success signal did not arrive on time.',
  'PersonalOps/PO20.webp':
    'Healthchecks.io email: personal-ops is UP again after 51 seconds of downtime.',
  'PersonalOps/PO18.webp':
    'Database query: the notes scan last succeeded about 20 hours ago and no alert has been sent.',
  'PersonalOps/PO16.webp':
    'Telegram chat: the bot says the notes scan has not succeeded for 20 hours, then that it is working again. A /status reply lists each job.',
  'PersonalOps/PO17.webp':
    'The same database query later: the notes scan succeeded 12 minutes ago.',
  'PersonalOps/PO10.webp':
    'Terminal: nmap reports that the host seems down and scans 0 hosts.',
  'PersonalOps/PO11.webp':
    'Terminal on the mini PC: printing and modem services are disabled and inactive, and automatic updates allow security sources.',
  'PersonalOps/PO7.webp':
    'Test run with 2 of 5 failing: a 10-digit number in a payee name came through when it should have been masked.',
  'PersonalOps/PO8.webp':
    'Docker container list: backup, database, knowledge base, MCP server and Ollama are up, and the two one-off jobs exited with code 0.',
  'PersonalOps/PO9.webp':
    "Telegram message from the bot summarising last week's spending: $296.14, the lowest of the last four weeks.",
  'PersonalOps/PO4.webp':
    'Container list: the database is only published on 127.0.0.1, the MCP server on port 3000 of the home network, and the knowledge base on no port.',
  'PersonalOps/PO5.webp':
    'Terminal: the server is on the latest merge and its log counts 22 notes indexed.',
  'PersonalOps/PO6.webp':
    'Claude answering a question about my biggest issue in the expense claims project, citing the diary entry it came from.',
  'PersonalOps/PO1.webp':
    'Firewall rules in the DOCKER-USER chain: ports 8080 and 3000 are allowed from the home network, with a drop rule after them.',
  'PersonalOps/PO2.webp':
    'Firewall status: active, allowing ports 8080 and 22 from the home network only.',
  'PersonalOps/PO3.webp':
    'Claude Code calling the ping tool and getting back "pong (database: ok)".',
  'SecureExpenseClaims/SEC64.webp':
    'Attack script output: 28 checks, all PASS. Attacks get 400, 401, 403, 404 or 409, and four legitimate actions get 200. It ends "Every attack was refused."',
  'SecureExpenseClaims/SEC65.webp':
    "Terminal: a request to the live API with Alice's real token returns 200.",
  'SecureExpenseClaims/SEC62.webp':
    "The API container's environment variables in Azure, including the sign-in authority and valid audience.",
  'SecureExpenseClaims/SEC61.webp':
    'Azure job history: the database migration job succeeded in 34 seconds.',
  'SecureExpenseClaims/SEC63.webp':
    'The app running on its Azure address, signed in as Alice with no claims yet.',
  'SecureExpenseClaims/SEC56.webp':
    'The app stuck on "Signing in..." while the browser console shows 401 errors from the API.',
  'SecureExpenseClaims/SEC57.webp':
    "The API's response body: status 401, title Unauthorized.",
  'SecureExpenseClaims/SEC58.webp':
    'The app on localhost, signed in as Alice with no claims yet.',
  'SecureExpenseClaims/SEC60.webp':
    "Two browser windows: Alice's $20 claim shows as submitted, and Manny sees it waiting for his approval.",
  'SecureExpenseClaims/SEC59.webp':
    "The app's audit log, listing who submitted, approved and paid claims and who changed a manager.",
  'SecureExpenseClaims/SEC55.webp':
    'Test run with 1 of 8 failing: a token for another app was accepted with 200 when the test expected 401.',
  'SecureExpenseClaims/SEC53.webp':
    'Entra app roles for the API: Admin, Finance, Manager and Employee, each with a short description.',
  'SecureExpenseClaims/SEC54.webp':
    'Entra users list: Adam, Alice, Charles Goodsir, Fiona and Manny.',
  'SecureExpenseClaims/SEC52.webp':
    'Role assignments: Adam is Admin, Alice is Employee, Fiona is Employee and Finance, and Manny is Employee and Manager.',
  'SecureExpenseClaims/SEC49.webp':
    'Drift check fails with exit code 2: the plan would change 1 resource, removing a drifttest tag from the storage account.',
  'SecureExpenseClaims/SEC50.webp':
    'Drift check passes: no changes, the infrastructure matches the configuration.',
  'SecureExpenseClaims/SEC51.webp':
    'Drift check run by hand and passing, with the summary "Environment is torn down, so there\'s nothing to compare."',
  'SecureExpenseClaims/SEC48.webp':
    'Log query showing why the migration job failed: a Postgres function for creating Entra logins does not exist.',
  'SecureExpenseClaims/SEC47.webp':
    "Terminal: the migration job goes from Running to Succeeded, and the API's readiness check then returns Healthy with 200.",
  'SecureExpenseClaims/SEC44.webp':
    'Image scan job with every step passing except the push to the registry, which is skipped because it only runs on main.',
  'SecureExpenseClaims/SEC43.webp':
    'Terminal, against the API in Azure: /me returns 401 both without headers and with the dev login headers. The readiness check returns 503.',
  'SecureExpenseClaims/SEC45.webp':
    'Resource group access list: the deploy identity is Contributor and access control administrator, and the plan identity is only Reader.',
  'SecureExpenseClaims/SEC46.webp':
    'Azure condition card reading "Constrain roles: allow user to only assign roles you select", marked as configured.',
  'SecureExpenseClaims/SEC42.webp':
    'Azure activity log: three successful network operations on the subnet, made by the Postgres service.',
  'SecureExpenseClaims/SEC40.webp':
    'Postgres networking page: private access through the virtual network is selected and public access is not.',
  'SecureExpenseClaims/SEC41.webp':
    'Postgres authentication page: Microsoft Entra authentication only, with the migrations identity as the administrator.',
  'SecureExpenseClaims/SEC38.webp':
    "Terraform init fails with a 401: no federated identity matches the pull request's subject.",
  'SecureExpenseClaims/SEC35.webp':
    "Role lists for two identities: plan has Reader and deploy has Contributor on the app's resource group. Both can write to the Terraform state.",
  'SecureExpenseClaims/SEC36.webp':
    "The deploy identity's one federated credential, which trusts GitHub Actions for this repository.",
  'SecureExpenseClaims/SEC37.webp':
    'GitHub settings for the azure environment, with required reviewers on and charles-goodsir as the reviewer.',
  'SecureExpenseClaims/SEC39.webp':
    'GitHub checks on main: 9 passed, including Infra Apply, and 1 was skipped.',
  'SecureExpenseClaims/SEC34.webp':
    'Terminal: the same dev login headers get 401 from the container in Production mode and 200 from the local development stack.',
  'SecureExpenseClaims/SEC33.webp':
    'A draft claim with the error "415: Unsupported Media Type" under the receipt upload.',
  'SecureExpenseClaims/SEC32.webp':
    "Alice's claims list with receipt links, an upload box on the draft claim, and claims at each status from Draft to Paid.",
  'SecureExpenseClaims/SEC28.webp':
    'The app as Manny, a manager, with two claims waiting and Approve and Reject buttons on each.',
  'SecureExpenseClaims/SEC30.webp':
    'The app as Alice, an employee, with four claims: one paid, one approved and two submitted.',
  'SecureExpenseClaims/SEC31.webp':
    'Terminal: an employee lists their claims, then tries to pay one and gets 403 Forbidden.',
  'SecureExpenseClaims/SEC26.webp': 'Front-end test run: all 4 tests pass.',
  'SecureExpenseClaims/SEC23.webp':
    "Terminal: an admin sets an employee's manager and gets 204, and the audit log then shows the change.",
  'SecureExpenseClaims/SEC24.webp': 'Test summary: 51 tests, all passing.',
  'SecureExpenseClaims/SEC22.webp':
    'Terminal: of 101 requests, 100 return 200 and 1 returns 429. The next two rounds all return 429.',
  'SecureExpenseClaims/SEC21.webp': 'Test summary: 44 tests, all passing.',
  'SecureExpenseClaims/SEC19.webp':
    'Terminal: a text file renamed to fake.pdf is uploaded and refused with 415 Unsupported Media Type.',
  'SecureExpenseClaims/SEC20.webp':
    'Terminal: a real PDF is accepted with 201, then downloaded as an attachment with a file name the server made up.',
  'SecureExpenseClaims/SEC18.webp': 'Test summary: 42 tests, all passing.',
  'SecureExpenseClaims/SEC17.webp': 'Test summary: 31 tests, all passing.',
  'SecureExpenseClaims/SEC15.webp':
    "Terminal: both health checks return 200, /me returns 401 without sign-in, and returns Alice's ID and role with it.",
  'SecureExpenseClaims/SEC16.webp':
    'Terminal: Bob can read his own claim with 200, and Alice gets 404 Not Found for the same claim.',
  'SecureExpenseClaims/SEC14.webp': 'Test summary: 18 tests, all passing.',
  'SecureExpenseClaims/SEC13.webp':
    "Terminal: /me returns 401 without the dev headers, and the user's ID and roles with them.",
  'SecureExpenseClaims/SEC12.webp': 'Test summary: 6 tests, all passing.',
  'SecureExpenseClaims/SEC11.webp':
    'Test run against a real Postgres container, showing the SQL it ran. All 3 tests pass.',
  'SecureExpenseClaims/SEC10.webp':
    'Pull request with 6 required checks passing and 1 skipped, ready to merge.',
  'SecureExpenseClaims/SEC9.webp':
    'Terminal: the first database migration. It logs one error because the history table does not exist yet, then applies and finishes.',
  'PortfolioSite/PS3.webp':
    'Terminal: the live site check passes for charlesgoodsir.com and fails for example.com, which does not redirect to HTTPS.',
  'PortfolioSite/PS1.webp':
    'CI log: npm audit fails with 5 high severity vulnerabilities, traced from braces up to the gh-pages package.',
  'PortfolioSite/PS2.webp':
    'Workflow graph: the test and secret scan jobs pass, then the deploy to GitHub Pages runs.',
  'SecureExpenseClaims/SEC7.webp':
    'Terminal: the readiness check returns 200 and Healthy.',
  'SecureExpenseClaims/SEC8.webp': 'GitHub checks on main: all 6 pass.',
  'SecureExpenseClaims/SEC5.webp':
    'Gitleaks run locally, finding the made-up API key I committed as a test.',
  'SecureExpenseClaims/SEC6.webp':
    'Pull request with the fake secret: the required secret scan fails and the other five required checks pass.',
  'SecureExpenseClaims/SEC3.webp':
    'Pull request with five checks still queued or running, none of them marked as required.',
  'SecureExpenseClaims/SEC4.webp':
    'The five checks after they finished, all passing.',
  'SecureExpenseClaims/SEC1.webp':
    "Semgrep fails with one blocking finding: the API's Dockerfile sets no user, so the container may run as root.",
  'SecureExpenseClaims/SEC2.webp':
    'Trivy fails the web image, with 1 vulnerability in its Alpine base.',
  'SecureAzureLandingZone/SALZ28.webp':
    'Terraform plan: no changes, the infrastructure matches the configuration.',
  'SecureAzureLandingZone/SALZ29.webp':
    'The drift check pipeline, run by hand and passing in 35 seconds.',
  'SecureAzureLandingZone/SALZ30.webp':
    'Pipeline with all four stages passing: Validate, Security Scan, Plan and Apply, with one approval check passed.',
  'SecureAzureLandingZone/SALZ26.webp':
    'Drift check fails with "Azure no longer matches the Terraform code". The plan would remove a drifttest tag.',
  'SecureAzureLandingZone/SALZ27.webp':
    "The resource group's tags in the Azure portal, with drifttest set to true by hand.",
  'SecureAzureLandingZone/SALZ22.webp':
    'Terraform plan for the Key Vault private endpoint: 1 to add, 0 to change, 0 to destroy.',
  'SecureAzureLandingZone/SALZ21.webp':
    'Terraform plan: no changes, the infrastructure matches the configuration.',
  'SecureAzureLandingZone/SALZ20.webp':
    'Terraform plan: 7 to add, 2 to change, 0 to destroy.',
  'CTFMap/CTFMap1.webp':
    'The CTF map: a glowing grid arena with six orange flags, each labelled with a page of the site.',
  'SecureAzureLandingZone/SALZ19.webp':
    'Terraform plan for the private endpoint: 7 to add, 2 to change, 0 to destroy.',
  'SecureAzureLandingZone/SALZ18.webp':
    'Terraform plan for the DNS zones: 6 to add, 2 to change, 0 to destroy.',
  'SecureAzureLandingZone/SALZ17.webp':
    'Terraform plan for the new subnet and its security group: 2 to add, 2 to change, 0 to destroy.',
  'SecureAzureLandingZone/SALZ16.webp':
    'Terraform plan for logging storage reads, writes and deletes: 3 to add, 0 to change, 0 to destroy.',
  'SecureAzureLandingZone/SALZ14.webp':
    "Pull request that can't be merged yet, waiting on the required Azure pipeline check.",
  'SecureAzureLandingZone/SALZ15.webp':
    'Pipeline log: the Terraform download passes its checksum check before it is unzipped.',
  'SecureAzureLandingZone/SALZ23.webp':
    'Trivy report: 4 misconfigurations in main.tf, one of them critical because the network rules allow access by default.',
  'SecureAzureLandingZone/SALZ24.webp':
    'Terraform apply fails: creating the storage account returns 409 Conflict.',
  'SecureAzureLandingZone/SALZ25.webp':
    'Pipeline with all four stages passing, including Apply.',
  'SecureAzureLandingZone/SALZ12.webp':
    'Pipeline with all four stages passing, including the first real Apply.',
  'SecureAzureLandingZone/SALZ13.webp':
    'Azure activity log for the resource group, showing 33 operations from the deployment.',
  'SecureAzureLandingZone/SALZ10.webp':
    'Pipeline code for the Apply stage: a deployment job in the production environment that applies the saved plan.',
  'SecureAzureLandingZone/SALZ11.webp':
    'Pipeline with all four stages passing, and one approval check passed on Apply.',
  'SecureAzureLandingZone/SALZ8.webp':
    'Pipeline code for the Plan stage: it signs in to Azure, runs terraform plan and publishes the plan as an artifact.',
  'SecureAzureLandingZone/SALZ9.webp':
    'Pipeline with three stages passing: Validate, Security Scan and Plan.',
  'Homelab/HomeLabAzurePipelines2.webp':
    'Pipeline paused at the staging deploy, which needs permission to use 2 resources. The scan, build and test stages have passed.',
  'Homelab/HomeLabAzurePipelines3.webp':
    'Permission prompt for the staging deploy, asking to use the deploy key file and the staging environment.',
  'Homelab/HomeLabAzurePipelines4.webp':
    "Azure DevOps agent pool showing the mini PC's agent online and idle.",
  'Homelab/HomeLabAzurePipelines5.webp':
    'Pipeline with all eight stages passing, including the staging and production deploys.',
  'Homelab/HomeLabAzurePipelines1.webp':
    'The new Azure pipeline just after it was triggered, with eight stages and none started yet.',
  'SecureAzureLandingZone/SALZ6.webp':
    'A pipeline run just after it was triggered, with the new Security Scan stage queued after Validate.',
  'SecureAzureLandingZone/SALZ7.webp':
    'Validate and Security Scan stages, both passing.',
  'SecureAzureLandingZone/SALZ4.webp':
    'Pipeline code for the Validate stage: install Terraform, then run the format check, init and validate.',
  'SecureAzureLandingZone/SALZ5.webp':
    'Pipeline log: terraform validate reports that the configuration is valid.',
  'SecureAzureLandingZone/SALZ3.webp':
    'Pipeline log: the Terraform format check passes.',
  'SecureAzureLandingZone/SALZ1.webp':
    'Pipeline stuck on Install Terraform for over 2 minutes, stopped after unzipping LICENSE.txt.',
  'SecureAzureLandingZone/SALZ2.webp':
    'The same step fixed: Terraform 1.9.8 installs in 1 second.',
  'Homelab/HomeLabTerraform1.webp':
    'Azure portal showing the storage account that Terraform created in Australia East.',
  'Homelab/HomeLabTerraform2.webp':
    "The storage account's activity log, showing 14 operations from the deployment.",
  'Homelab/HomeLabPasswordFix1.webp':
    "The app's seed data before the fix, with both users' passwords written in plain text.",
  'Homelab/HomeLabPasswordFix2.webp':
    'The fixed login code: a parameterised query, then a check of the password against its stored hash.',
  'Homelab/HomeLabPasswordFix3.webp':
    'The app after the fix: a normal administrator login succeeds.',
  'Homelab/HomeLabPasswordFix4.webp':
    'The app after the fix: a SQL injection login attempt gets "Invalid credentials".',
  'Homelab/HomeLabCICD1.webp':
    'Pipeline run in progress: the Semgrep and dependency scans have failed, and the secret scan found no leaks.',
  'Burp/Lab1Authentication.webp':
    'Burp Intruder set up to try a list of 101 usernames against the login form.',
  'Burp/Lab2Authentication.webp':
    "Lab solved: carlos's account page, open without his 2FA code.",
  'Burp/Lab3Authentication.webp':
    'Burp Repeater: a password reset request with the username changed to carlos, answered with a 302 redirect.',
  'Burp/Lab4Authentication.webp':
    'Burp Intruder results: the username "agenda" stands out because its error message is slightly different from the rest.',
  'Burp/Lab5Authentication.webp':
    'Burp Intruder set up to change the X-Forwarded-For header with every password guess.',
  'Burp/Lab27XSS.webp':
    'Lab solved: clicking the injected "Click me" link opens an alert box showing 1.',
  'Burp/Lab15XSS.webp':
    'The lab\'s response to a blocked payload: "Tag is not allowed".',
  'Burp/Lab17XSS.webp':
    'The lab page with dev tools open, showing my search text reflected inside the canonical link tag.',
  'Burp/Lab12XSS.webp':
    "The site's searchResults.js in dev tools, where the server's response is passed to eval.",
  'Homelab/HomeLabXSS1.webp':
    'The app with an image payload in the search box. The page shows a broken image, so the input was treated as HTML.',
  'Homelab/HomeLabXSS2.webp':
    'Alert box showing "localhost", fired by the injected script.',
  'Homelab/HomeLabXSSFix1.webp':
    'The app after the fix: the same payload is shown as plain text.',
  'Homelab/HomeLabXSS3.webp':
    'The app before the fix, showing a broken image after a search, with a red note saying the injected markup ran as real HTML.',
  'Homelab/SQLiHomeLabProductFix.webp':
    'Terminal: a normal product search for "lap" returns the laptop stand.',
  'Homelab/HomeLabProductFix2.webp':
    'Terminal: a product search containing a single quote returns an empty list and no error.',
  'Homelab/HomeLabProductFix3.webp':
    'Terminal: the same single quote search run again, still returning an empty list.',
  'Homelab/SQLiHomeLabDay2.webp':
    'Terminal: a login request with the wrong details returns 401 and "Invalid credentials".',
  'Homelab/SQLiHomeLabDay2.1.webp':
    'Terminal: a SQL injection in the username logs in as administrator with any password, returning 200.',
  'Homelab/SQLiHomeLabLoginFix.webp':
    'Terminal: the same SQL injection after the fix returns 401 and "Invalid credentials".',
  'Homelab/SQLiHomeLabGrep.webp':
    'Semgrep log with 69 blocking findings, starting with SQL injection in ProductsController.cs.',
  'Homelab/HomeLab3.webp':
    "Terminal: the app's response headers, now including a Content-Security-Policy and other security headers.",
  'Homelab/HomeLab3GhAction.webp':
    'Semgrep job failing with 69 blocking findings from four rules.',
  'Homelab/HomeLab4.webp':
    'ZAP scan summary: 0 failures, 3 warnings and 64 passes.',
  'Homelab/HomeLab2.webp':
    'Terminal on the mini PC: Docker building the app, with a firewall rule allowing port 8080 from the home network.',
  'Homelab/HomeLab1.webp':
    'The mini PC on a carpet, with a USB Wi-Fi adapter plugged in and its power supply beside it.',
  'Burp/Lab6XSS.webp':
    "Dev tools: the Back link's href has become javascript:alert(document.cookie).",
  'Burp/Lab7XSS.webp':
    'Browser console showing that window.location.hash.slice(1) returns the text after the # sign.',
  'Burp/Lab7XSS2.webp':
    'Browser console adding a new heading to the lab page, to test how the page can be changed.',
  'Burp/Lab8XSS.webp':
    "Dev tools: my search text is placed inside the search box's value attribute.",
  'Burp/Lab8XSS2.webp':
    'Dev tools: the payload closes the value attribute and adds an onmouseover handler to the search box.',
  'Burp/Lab9XSS.webp':
    "The blog's comments, with my test comment's author name shown as a link.",
  'Burp/Lab9XSS2.webp':
    "Clicking the comment author's link opens an alert box.",
  'Burp/Lab10XSS.webp':
    'The payload breaks out of a JavaScript string on the page, as shown in dev tools.',
  'Burp/Lab11XSS.webp':
    'The search page showing results for "2", so AngularJS worked out the sum I entered.',
  'Burp/Lab4XSS.webp':
    'The store list with my own value, p3p, added above London, Paris and Milan.',
  'Burp/Lab4XSS2.webp':
    'Dev tools: my value p3p has been written into the page as a new option.',
  'Burp/Lab5XSS.webp':
    'Lab solved: the injected image tag and its onerror handler are in the page.',
  'Homelab/SQLiHomeLabDay1.webp':
    "The vulnerable app: logging in as administrator'-- succeeds through SQL injection.",
  'Homelab/XSSHomeLabDay1.webp':
    'The vulnerable app: an image payload in the product search opens an alert box showing 1.',
  'Homelab/WorkflowRunningDay1.webp':
    'GitHub Actions showing the first Semgrep workflow run in progress.',
  'Homelab/FirstWorkflowResultDay1.webp':
    "The first Semgrep result: 2 blocking findings, an action that isn't pinned to a commit and a SQL injection.",
  'Burp/Lab1XSS.webp':
    "An alert box showing 1, fired by a script tag in the page's search parameter.",
  'Burp/CompletedSQLiLabs.webp':
    "PortSwigger's SQL injection learning path, 51 of 51 complete on 30 July 2026.",
  'Burp/Lab10.webp':
    'The shop page listing usernames and passwords among the products, returned by a UNION attack.',
}
