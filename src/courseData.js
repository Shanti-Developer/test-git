export const lessons = [
  {
    id: "terminal-commands",
    number: 1,
    title: "Terminal Commands",
    thaiTitle: "คำสั่ง Terminal พื้นฐาน",
    definition:
      "Terminal = a text window where you control files, folders, programs, and Git by typing commands.",
    thaiExplanation:
      "Terminal คือหน้าต่างที่เราใช้พิมพ์คำสั่งเพื่อควบคุมไฟล์ โฟลเดอร์ โปรแกรม และ Git โดยตรง ทั้ง Linux และ macOS ใช้แนวคิดแบบ Unix คล้ายกันมาก",
    whyItMatters:
      "โดยทั่วไป Git จะถูกสอนผ่าน terminal ผู้เรียนจึงต้องรู้ว่าตอนนี้อยู่โฟลเดอร์ไหน มีไฟล์อะไรบ้าง และต้องสร้าง อ่าน ย้าย ค้นหา และลบไฟล์สำหรับฝึกได้อย่างปลอดภัย ก่อนจะไปเรียนคำสั่ง Git",
    diagramType: "terminal",
    diagram: [
      { label: "Terminal", thai: "พิมพ์คำสั่ง", tone: "blue" },
      { label: "Files/Folders", thai: "จัดการไฟล์", tone: "amber" },
      { label: "Git Commands", thai: "ใช้ Git ต่อได้", tone: "green" },
    ],
    diagramCaption:
      "ทักษะ terminal มาก่อน: เดินเข้าออกโฟลเดอร์ ดูไฟล์ แล้วค่อยรันคำสั่ง Git ในตำแหน่งที่ถูกต้อง",
    commands: [
      {
        label: "Navigation basics",
        command: "pwd\nls\nls -la\ncd Desktop\ncd ..\nclear",
        explain:
          "บอกว่าเราอยู่ที่ไหน แสดงรายชื่อไฟล์รวมไฟล์ที่ซ่อนอยู่ เดินเข้าออกระหว่างโฟลเดอร์ และล้างหน้าจอ",
      },
      {
        label: "Create a safe practice folder",
        command: "mkdir command-demo\ncd command-demo\ntouch students.txt",
        explain:
          "สร้างโฟลเดอร์สำหรับเดโมในห้องเรียน เข้าไปข้างใน แล้วสร้างไฟล์ข้อความเปล่า",
      },
      {
        label: "Write and read text",
        command:
          'echo "Alice" > students.txt\necho "Bob" >> students.txt\ncat students.txt',
        explain:
          "> เขียนหรือเขียนทับไฟล์ >> เพิ่มข้อความต่อท้าย และ cat แสดงเนื้อหาในไฟล์",
      },
      {
        label: "Search and count",
        command: 'grep "Bob" students.txt\nwc -l students.txt\nfind . -name "*.txt"',
        explain:
          "grep ค้นหาข้อความข้างในไฟล์ wc -l นับจำนวนบรรทัด และ find หาไฟล์จากชื่อ",
      },
      {
        label: "Copy, rename, and remove",
        command:
          "cp students.txt backup.txt\nmv backup.txt old-students.txt\nrm old-students.txt",
        explain:
          "cp คัดลอก mv เปลี่ยนชื่อหรือย้าย และ rm ลบไฟล์ ใช้ rm อย่างระมัดระวัง",
      },
      {
        label: "Pipes and redirects",
        command: 'cat students.txt | grep "Alice"\ngrep "Bob" students.txt > matches.txt',
        explain:
          "| ส่งผลลัพธ์ไปเข้าอีกคำสั่งหนึ่ง > บันทึกผลลัพธ์ของคำสั่งลงไฟล์",
      },
      {
        label: "macOS live demo commands",
        command: "open .\ncat students.txt | pbcopy\npbpaste\nsw_vers",
        explain:
          "บน macOS คำสั่ง open . เปิดโฟลเดอร์ใน Finder, pbcopy/pbpaste ใช้คลิปบอร์ด และ sw_vers แสดงเวอร์ชันของ macOS",
      },
      {
        label: "Linux equivalents to mention",
        command: "xdg-open .\nsudo apt install package\nip addr",
        explain:
          "บน Linux คำสั่ง xdg-open เปิดโฟลเดอร์ apt ติดตั้งแพ็กเกจบน Ubuntu/Debian และ ip addr แสดงที่อยู่เครือข่าย",
      },
      {
        label: "Clean up the demo",
        command: "cd ..\nrm -r command-demo",
        explain:
          "ออกจากโฟลเดอร์เดโมแล้วลบทิ้ง อธิบายว่า rm -r ลบโฟลเดอร์พร้อมทุกอย่างข้างในทั้งหมด",
      },
    ],
    statusExamples: [
      { output: "/Users/teacher/Desktop", meaning: "pwd แสดง path ของโฟลเดอร์ปัจจุบัน" },
      { output: "students.txt", meaning: "ls แสดงไฟล์ที่เราสร้างไว้ในโฟลเดอร์ปัจจุบัน" },
      { output: "Alice\nBob", meaning: "cat แสดงข้อความที่เก็บอยู่ในไฟล์ students.txt" },
      { output: "2 students.txt", meaning: "wc -l พบว่ามีสองบรรทัดในไฟล์" },
    ],
    commonConfusion:
      "คำสั่งจัดการไฟล์และโฟลเดอร์บน Linux กับ macOS เหมือนกันเกือบทั้งหมด แต่คำสั่งระดับระบบจะต่างกัน เช่น macOS ใช้ open . ส่วน Linux หลายตัวใช้ xdg-open .",
    nextConcept:
      "ต่อไป เชื่อมทักษะ terminal เข้ากับ Git โดยเรียนความต่างระหว่าง Git ในเครื่องของเรากับ GitHub บนออนไลน์",
  },
  {
    id: "git-github",
    number: 2,
    title: "Git vs GitHub",
    thaiTitle: "Git กับ GitHub ต่างกันอย่างไร",
    definition:
      "Git = the version control tool on your computer. GitHub = the online place that stores and shares Git repositories.",
    thaiExplanation:
      "Git คือเครื่องมือเก็บประวัติโค้ดในเครื่องของเรา ส่วน GitHub คือเว็บที่เอา repository ไปฝาก แชร์ และทำงานร่วมกับคนอื่น",
    whyItMatters:
      "ผู้เรียนต้องแยกงานในเครื่องออกจากงานออนไลน์ เรา commit ได้ทั้งวันโดยที่ GitHub ยังไม่เห็นอะไรเลย จนกว่าจะ push",
    diagramType: "git-github",
    diagram: [
      { label: "Your files", thai: "ไฟล์ในเครื่อง", tone: "blue" },
      { label: "Git", thai: "ประวัติในเครื่อง", tone: "green" },
      { label: "GitHub", thai: "สำเนาออนไลน์", tone: "purple" },
    ],
    diagramCaption: "Git ทำงานในเครื่องก่อน GitHub จะได้รับ commit ก็ต่อเมื่อเรา push เท่านั้น",
    commands: [
      { label: "Check Git state", command: "git status", explain: "แสดงสิ่งที่ Git เห็นใน repo ในเครื่องนี้" },
      { label: "Send commits online", command: "git push", explain: "อัปโหลด commit ในเครื่องขึ้นไปยัง GitHub" },
    ],
    statusExamples: [
      { output: "On branch main", meaning: "Git กำลังอ่าน branch ในเครื่องชื่อ main" },
      {
        output: "Your branch is ahead of 'origin/main' by 1 commit.",
        meaning: "เครื่องของเรามี commit ที่ GitHub ยังไม่มี",
      },
    ],
    commonConfusion: "commit ไม่ใช่การอัปโหลด commit คือบันทึกในเครื่อง ส่วน push คืออัปโหลดขึ้น GitHub",
    nextConcept:
      "ต่อไป ตั้งค่า Git ในเครื่องเพื่อให้ commit มีชื่อและอีเมลผู้เขียนที่ถูกต้อง",
  },
  {
    id: "install-config",
    number: 3,
    title: "Install Git and Set Identity",
    thaiTitle: "ติดตั้ง Git และตั้งค่าชื่อผู้เขียน",
    definition: "Git identity = the name and email Git writes into every commit you create.",
    thaiExplanation:
      "Git identity คือชื่อและอีเมลที่ Git ใส่ไว้ใน commit ทุกอัน เพื่อบอกว่า commit นี้ใครเป็นคนสร้าง",
    whyItMatters:
      "ถ้าตั้ง identity ไม่ถูก commit อาจขึ้นชื่อผู้เขียนผิดคน เมื่อทำงานหลายบัญชี ควรใช้ config เฉพาะ repo มากกว่า config แบบ global",
    diagramType: "identity",
    diagram: [
      { label: "computer", thai: "เครื่องของเรา", tone: "blue" },
      { label: "git config", thai: "ตั้งชื่อและอีเมล", tone: "amber" },
      { label: "commit author", thai: "ชื่อใน commit", tone: "green" },
    ],
    diagramCaption: "identity คือ metadata ใน commit แยกคนละส่วนกับการล็อกอินด้วย SSH",
    commands: [
      { label: "Check Git version", command: "git --version", explain: "ยืนยันว่าติดตั้ง Git แล้ว" },
      {
        label: "Set local name",
        command: 'git config user.name "Shanti-Developer"',
        explain: "ตั้งชื่อผู้เขียนเฉพาะ repo นี้เท่านั้น",
      },
      {
        label: "Set local email",
        command: 'git config user.email "shantilink.dev@gmail.com"',
        explain: "ตั้งอีเมลผู้เขียนเฉพาะ repo นี้เท่านั้น",
      },
      {
        label: "Verify local identity",
        command: "git config --local --get user.name\ngit config --local --get user.email",
        explain: "อ่านค่า identity ที่ตั้งไว้เฉพาะ repo นี้",
      },
    ],
    statusExamples: [
      {
        output: "fatal: --local can only be used inside a git repository",
        meaning: "เรากำลังใช้ config แบบ local ก่อนที่โฟลเดอร์จะเป็น repo",
      },
      {
        output: "Shanti-Developer\nshantilink.dev@gmail.com",
        meaning: "repo นี้จะเขียนค่าเหล่านั้นลงใน commit ใหม่",
      },
    ],
    commonConfusion:
      "Git identity ไม่ใช่สิ่งเดียวกับการล็อกอิน GitHub identity ใช้ติดป้ายชื่อบน commit ส่วน SSH ใช้พิสูจน์สิทธิ์ในการ push",
    nextConcept:
      "ต่อไป ตั้งค่า SSH เพื่อให้ GitHub รู้จักเครื่องนี้โดยไม่ต้องใช้รหัสผ่านแบบ HTTPS",
  },
  {
    id: "ssh-setup",
    number: 4,
    title: "SSH Setup for GitHub",
    thaiTitle: "ตั้งค่า SSH สำหรับ GitHub",
    definition:
      "SSH setup = create a key on your computer, add the public key to GitHub, then use SSH remote URLs.",
    thaiExplanation:
      "SSH คือวิธีให้เครื่องของเราพิสูจน์ตัวตนกับ GitHub โดยใช้ key แทนการใช้รหัสผ่านหรือ HTTPS token",
    whyItMatters:
      "SSH ปลอดภัยกว่าสำหรับงาน Git ประจำวัน และสำคัญมากเมื่อเครื่องเดียวมีหลายบัญชี GitHub โดย host alias ของ remote จะเป็นตัวกำหนดว่าจะใช้ key/บัญชีไหน",
    diagramType: "ssh",
    diagram: [
      { label: "private key", thai: "เก็บไว้ในเครื่อง", tone: "blue" },
      { label: "public key", thai: "ใส่ใน GitHub", tone: "amber" },
      { label: "SSH remote", thai: "push ผ่าน key", tone: "green" },
    ],
    diagramCaption: "ห้าม paste หรือแชร์ private key เด็ดขาด GitHub ต้องการแค่ public key เท่านั้น",
    commands: [
      { label: "List SSH files", command: "ls -al ~/.ssh", explain: "แสดง key และ config ที่มีอยู่" },
      {
        label: "Generate key",
        command:
          'ssh-keygen -t ed25519 -C "shantilink.dev@gmail.com" -f ~/.ssh/id_ed25519_shanti',
        explain: "สร้างคู่ SSH key ใหม่สำหรับบัญชี Shanti",
      },
      {
        label: "Start agent and add key",
        command: "ssh-add ~/.ssh/id_ed25519_shanti",
        explain: "โหลด private key เข้าไปเพื่อใช้กับ SSH",
      },
      {
        label: "Test GitHub alias",
        command: "ssh -T git@github-shanti",
        explain: "ตรวจสอบว่า SSH alias ชี้ไปยังบัญชี GitHub ที่ถูกต้อง",
      },
    ],
    statusExamples: [
      {
        output: "Hi Shanti-Developer! You've successfully authenticated...",
        meaning: "SSH ใช้งานได้ GitHub รู้จัก key/บัญชีนี้",
      },
      {
        output: "Permission denied (publickey).",
        meaning: "SSH หาไม่เจอหรือใช้ key ที่ GitHub อนุมัติไม่ได้",
      },
    ],
    commonConfusion:
      "อย่าใช้ remote แบบ HTTPS กับ workflow นี้ ให้ใช้ URL แบบ SSH เช่น git@github-shanti:Shanti-Developer/test-git.git",
    nextConcept:
      "ต่อไป เรียนรู้ไฟล์ SSH config ที่ map alias ของบัญชี เช่น github-shanti ให้ตรงกับ key ที่ถูกต้อง",
  },
  {
    id: "ssh-config-remote",
    number: 5,
    title: "SSH Config and Remote URL",
    thaiTitle: "SSH config และ remote URL",
    definition:
      "An SSH remote URL tells Git which GitHub account route to use when fetching or pushing.",
    thaiExplanation:
      "remote URL แบบ SSH จะบอก Git ว่าต้องไปที่ GitHub ผ่าน alias ไหน เช่น github-shanti เพื่อใช้ key และ account ที่ถูกต้อง",
    whyItMatters:
      "บนเครื่องที่มีหลายบัญชี GitHub การใช้ git@github.com อาจวิ่งไปบัญชีผิดได้ การใช้ alias เฉพาะบัญชีจะทำให้เส้นทางชัดเจน",
    diagramType: "remote-url",
    diagram: [
      { label: "origin", thai: "ชื่อ remote", tone: "blue" },
      { label: "github-shanti", thai: "alias เลือก account", tone: "amber" },
      { label: "GitHub repo", thai: "ปลายทางจริง", tone: "green" },
    ],
    diagramCaption:
      "ชื่อ remote มักเป็น origin ส่วน host alias เป็นตัวกำหนดว่าจะใช้ SSH key/บัญชีไหน",
    commands: [
      {
        label: "Example SSH config",
        command:
          "Host github-shanti\n  HostName github.com\n  User git\n  IdentityFile ~/.ssh/id_ed25519_shanti",
        explain: "map github-shanti ไปยัง GitHub โดยใช้ private key ของ Shanti",
      },
      {
        label: "Add SSH remote",
        command: "git remote add origin git@github-shanti:Shanti-Developer/test-git.git",
        explain: "เชื่อม repo ในเครื่องกับ repo บน GitHub ผ่าน alias ของ Shanti",
      },
      {
        label: "Fix existing remote",
        command: "git remote set-url origin git@github-shanti:Shanti-Developer/test-git.git",
        explain: "แทนที่ remote ที่เป็น HTTPS หรือผิดบัญชี",
      },
      { label: "Verify remote", command: "git remote -v", explain: "แสดง URL สำหรับ fetch และ push" },
    ],
    statusExamples: [
      {
        output: "origin  git@github-shanti:Shanti-Developer/test-git.git (push)",
        meaning: "การ push จะใช้ SSH alias ของ Shanti",
      },
      {
        output: "Repository not found",
        meaning: "repo อาจไม่มีอยู่ เจ้าของผิด หรือ SSH กำลังใช้ผิดบัญชี",
      },
    ],
    commonConfusion:
      "origin เป็นแค่ชื่อเล่น สิ่งสำคัญคือ SSH host alias และ path แบบ owner/repo",
    nextConcept: "ต่อไป เรียนรู้ว่าโฟลเดอร์ธรรมดากลายเป็น Git repository ได้อย่างไรด้วยคำสั่ง git init",
  },
  {
    id: "repository",
    number: 6,
    title: "Repository and git init",
    thaiTitle: "Repository และคำสั่ง git init",
    definition:
      "A repository is a project folder that Git tracks. git init creates the hidden .git history database.",
    thaiExplanation:
      "repository คือโฟลเดอร์โปรเจกต์ที่ Git ติดตาม ส่วน git init คือคำสั่งที่สร้าง .git เพื่อให้โฟลเดอร์ธรรมดากลายเป็น Git repo",
    whyItMatters:
      "ถ้าลบ .git ไฟล์ของเรายังอยู่ครบ แต่โฟลเดอร์จะเลิกเป็น Git repo และสูญเสียประวัติในเครื่องไป",
    diagramType: "repository",
    diagram: [
      { label: "normal folder", thai: "โฟลเดอร์ธรรมดา", tone: "blue" },
      { label: "git init", thai: "สร้าง .git", tone: "amber" },
      { label: "Git repo", thai: "ติดตามประวัติได้", tone: "green" },
    ],
    diagramCaption: "repo = ไฟล์ที่เราทำงานด้วย บวกกับฐานข้อมูลประวัติ .git ที่ซ่อนอยู่",
    commands: [
      { label: "Create a repo", command: "git init", explain: "สร้างโฟลเดอร์ .git ที่ซ่อนอยู่ในไดเรกทอรีปัจจุบัน" },
      { label: "Rename default branch", command: "git branch -M main", explain: "ตั้งชื่อ branch หลักให้เป็น main" },
      { label: "See hidden files", command: "ls -la", explain: "บน macOS/Linux คำสั่งนี้แสดงโฟลเดอร์ .git ได้" },
    ],
    statusExamples: [
      { output: "fatal: not a git repository", meaning: "โฟลเดอร์นี้ยังไม่มีฐานข้อมูล .git" },
      {
        output: "Initialized empty Git repository in .../.git/",
        meaning: "Git สร้างฐานข้อมูลประวัติที่ซ่อนอยู่แล้ว",
      },
      { output: "## No commits yet on main", meaning: "repo มีอยู่แล้ว แต่ยังไม่มี commit เลย" },
    ],
    commonConfusion:
      "โฟลเดอร์ธรรมดาที่มีโค้ดไม่ได้เป็น Git repo โดยอัตโนมัติ มันจะเป็น repo ก็ต่อเมื่อมี .git",
    nextConcept: "ต่อไป เรียนรู้ working tree: ไฟล์จริง ๆ ที่เราแก้ทุกวัน",
  },
  {
    id: "working-tree",
    number: 7,
    title: "Working Tree",
    thaiTitle: "Working Tree คือไฟล์จริงในเครื่อง",
    definition: "Working tree = the real files currently visible in your local project folder.",
    thaiExplanation:
      "working tree คือไฟล์จริงที่เราเปิด แก้ ลบ หรือเพิ่มในเครื่อง ไม่ได้หมายถึงไฟล์ที่เปลี่ยนเท่านั้น แต่คือไฟล์ local ทั้งชุด",
    whyItMatters:
      "Git เปรียบเทียบ working tree กับ commit ล่าสุด ถ้าไฟล์ต่างกัน Git จะเรียก working tree ว่า dirty",
    diagramType: "working-tree",
    diagram: [
      { label: ".git history", thai: "ประวัติที่บันทึกไว้", tone: "green" },
      { label: "compare", thai: "เปรียบเทียบ", tone: "neutral" },
      { label: "working tree", thai: "ไฟล์ที่เห็นจริง", tone: "blue" },
    ],
    diagramCaption:
      "working tree ยังอยู่หลังจาก push เพียงแต่จะ clean เมื่อมันตรงกับ commit ล่าสุด",
    commands: [
      { label: "Check working tree", command: "git status", explain: "แสดงว่าไฟล์อยู่ในสถานะ clean, modified, staged หรือ untracked" },
      { label: "See unstaged edits", command: "git diff", explain: "แสดงการเปลี่ยนแปลงใน working tree ที่ยังไม่ได้ stage" },
    ],
    statusExamples: [
      { output: "nothing to commit, working tree clean", meaning: "ไฟล์ของเราตรงกับ commit ล่าสุดในเครื่อง" },
      { output: " M README.md", meaning: "README.md ถูกแก้ใน working tree แต่ยังไม่ได้ stage" },
      { output: "?? notes.txt", meaning: "notes.txt เป็นไฟล์ใหม่ที่ยัง untracked" },
    ],
    commonConfusion:
      "working tree ไม่ได้แปลว่าโค้ดที่เปลี่ยน แต่หมายถึงไฟล์ในเครื่องของเรา ส่วนเวอร์ชันที่เปลี่ยนแล้วเรียกว่า dirty working tree",
    nextConcept:
      "ต่อไป เรียนรู้ staging: การเลือกว่าการเปลี่ยนแปลงไหนใน working tree จะเข้า commit ถัดไป",
  },
  {
    id: "staging",
    number: 8,
    title: "Staging Area / git add",
    thaiTitle: "Staging Area และคำสั่ง git add",
    definition: "Staging area = the set of changes selected for the next commit.",
    thaiExplanation:
      "staging area คือพื้นที่เตรียมบันทึก เราใช้ git add เพื่อบอก Git ว่าการแก้ไขไหนจะเข้า commit ถัดไป",
    whyItMatters:
      "staging ช่วยให้เราทำ commit ที่สะอาดได้ เราเลือกได้ทั้งไฟล์เดียว หลายไฟล์ หรือแม้แต่บางส่วนของไฟล์",
    diagramType: "staging",
    diagram: [
      { label: "working tree", thai: "แก้ไฟล์", tone: "blue" },
      { label: "git add", thai: "เลือกสิ่งที่จะบันทึก", tone: "amber" },
      { label: "staging area", thai: "รอ commit", tone: "green" },
    ],
    diagramCaption: "git add ยังไม่ได้บันทึกประวัติ แต่เป็นการเตรียมของสำหรับการบันทึกครั้งถัดไป",
    commands: [
      { label: "Stage one file", command: "git add README.md", explain: "เลือกการแก้ไขของ README.md เข้า commit ถัดไป" },
      { label: "Stage all from here", command: "git add .", explain: "stage ไฟล์ที่เปลี่ยน/ใหม่/ถูกลบ ตั้งแต่โฟลเดอร์ปัจจุบันลงไป" },
      { label: "Stage part of a file", command: "git add -p README.md", explain: "ให้เราเลือกเป็นช่วง ๆ ภายในไฟล์เดียว" },
      { label: "Unstage a file", command: "git restore --staged README.md", explain: "เอาออกจาก staging แต่ยังเก็บการแก้ใน working tree ไว้" },
    ],
    statusExamples: [
      { output: " M README.md", meaning: "แก้แล้วแต่ยังไม่ได้ stage" },
      { output: "M  README.md", meaning: "แก้แล้วและ stage แล้ว" },
      { output: "A  index.html", meaning: "ไฟล์ใหม่ที่ stage ไว้รอ commit" },
    ],
    commonConfusion:
      "git add ไม่ได้แปลว่าอัปโหลด และไม่ได้แปลว่าบันทึกสุดท้าย แต่หมายถึงการรอเข้า commit ถัดไป",
    nextConcept: "ต่อไป เรียนรู้ commit: การบันทึกสิ่งที่ stage ไว้ลงในประวัติในเครื่อง",
  },
  {
    id: "commit",
    number: 9,
    title: "Commit",
    thaiTitle: "Commit คือจุดบันทึกในเครื่อง",
    definition: "Commit = a local saved snapshot of staged changes, with a message and an ID.",
    thaiExplanation:
      "commit คือจุดบันทึกในเครื่อง Git จะเอาสิ่งที่อยู่ใน staging area ไปบันทึกเป็นประวัติใน .git",
    whyItMatters:
      "commit คือหน่วยที่ Git ใช้แชร์ เปรียบเทียบ merge rebase และ push โดย GitHub รับเป็น commit ไม่ใช่การแก้ไฟล์ดิบ ๆ ใน working tree",
    diagramType: "commit",
    diagram: [
      { label: "staging area", thai: "ของที่เลือกไว้", tone: "amber" },
      { label: "git commit", thai: "บันทึก", tone: "green" },
      { label: "local history", thai: "ประวัติใน .git", tone: "purple" },
    ],
    diagramCaption: "หลัง commit การเปลี่ยนแปลงจะถูกบันทึกในเครื่อง แต่ยังไม่อยู่บน GitHub จนกว่าจะ push",
    commands: [
      { label: "Commit staged changes", command: 'git commit -m "Update README"', explain: "สร้างจุดบันทึกในเครื่องพร้อมข้อความกำกับ" },
      { label: "Read commits", command: "git log --oneline", explain: "แสดง ID และข้อความของแต่ละ commit" },
      { label: "Read graph history", command: "git log --oneline --graph --all", explain: "แสดงรูปร่างของ branch พร้อมกับข้อความ commit" },
    ],
    statusExamples: [
      { output: "nothing to commit, working tree clean", meaning: "ไม่มีการเปลี่ยนแปลงที่ยังไม่ได้ commit เหลืออยู่" },
      {
        output: "Your branch is ahead of 'origin/main' by 1 commit.",
        meaning: "เรา commit ในเครื่องแล้วแต่ยังไม่ได้ push",
      },
    ],
    commonConfusion:
      "working tree ที่ clean ไม่ได้แปลว่า GitHub อัปเดตแล้วเสมอไป เราอาจยัง ahead ของ origin/main อยู่",
    nextConcept: "ต่อไป เรียนรู้ push และ remote: การส่ง commit ในเครื่องขึ้นไปยัง GitHub",
  },
  {
    id: "push-remote",
    number: 10,
    title: "Push and Remote",
    thaiTitle: "Push และ Remote",
    definition: "Remote = a named online copy of the repo. Push = upload local commits to a remote branch.",
    thaiExplanation:
      "remote คือปลายทางออนไลน์ เช่น GitHub ส่วน push คือการส่ง commit จากเครื่องเราไปยัง branch บน remote",
    whyItMatters:
      "push ไม่ใช่การ sync ทุกไฟล์แบบวิเศษ แต่เป็นการเผยแพร่ commit และเลื่อนตัวชี้ branch บน remote ไปข้างหน้า",
    diagramType: "remote",
    diagram: [
      { label: "local main", thai: "branch ในเครื่อง", tone: "blue" },
      { label: "git push", thai: "ส่ง commit", tone: "green" },
      { label: "origin/main", thai: "branch บน GitHub", tone: "purple" },
    ],
    diagramCaption:
      "origin คือชื่อ remote ที่ใช้กันทั่วไป ส่วน origin/main คือความทรงจำในเครื่องของเราเกี่ยวกับ branch main บน GitHub",
    commands: [
      { label: "Show remote URLs", command: "git remote -v", explain: "แสดงว่า fetch และ push วิ่งไปที่ไหน" },
      { label: "Add SSH remote", command: "git remote add origin git@github-shanti:Shanti-Developer/test-git.git", explain: "เชื่อม repo นี้กับ GitHub โดยใช้ SSH" },
      { label: "First push", command: "git push -u origin main", explain: "เผยแพร่ branch main และจดจำ upstream branch ไว้" },
      { label: "Normal push", command: "git push", explain: "เผยแพร่ commit ในเครื่องหลังจากตั้ง upstream แล้ว" },
    ],
    statusExamples: [
      { output: "main...origin/main [ahead 1]", meaning: "main ในเครื่องมี commit หนึ่งอันที่ยังไม่อยู่บน GitHub" },
      { output: "main...origin/main", meaning: "main ในเครื่องกับ main บน GitHub ตรงกัน" },
    ],
    commonConfusion:
      "push ไม่ใช่ merge หรือ rebase push แค่เผยแพร่ผลลัพธ์ commit ที่เรามีอยู่แล้วในเครื่องเท่านั้น",
    nextConcept: "ต่อไป เรียนรู้ branch: เส้นทางการทำงานที่แยกกันภายในประวัติ repo เดียวกัน",
  },
  {
    id: "branch",
    number: 11,
    title: "Branch",
    thaiTitle: "Branch คือเส้นเวลาของงาน",
    definition: "Branch = a movable name pointing to a commit.",
    thaiExplanation:
      "branch คือชื่อที่ชี้ไปยัง commit หนึ่ง ๆ เมื่อเรา commit บน branch นั้น ชื่อนั้นจะเลื่อนไปข้างหน้า",
    whyItMatters:
      "branch ช่วยให้เราลองแก้ของได้โดยไม่ต้องเอาขึ้น main โดยตรง ในโฟลเดอร์ธรรมดาหนึ่งอัน เราจะเห็น branch ที่ active ทีละอัน",
    diagramType: "branch",
    diagram: [
      { label: "main", thai: "งานหลัก", tone: "green" },
      { label: "feature", thai: "งานทดลอง", tone: "blue" },
      { label: "commits", thai: "จุดบันทึก", tone: "purple" },
    ],
    diagramCaption:
      ".git เก็บได้หลาย branch แต่ working tree จะแสดง branch ที่เรา checkout อยู่",
    commands: [
      { label: "Current branch", command: "git branch --show-current", explain: "แสดง branch ที่เรากำลังยืนอยู่" },
      { label: "Create branch", command: "git switch -c feature-login", explain: "สร้างและสลับไปยัง branch ใหม่" },
      { label: "Switch branch", command: "git switch main", explain: "เปลี่ยน working tree ให้แสดง branch main" },
      { label: "Push new branch", command: "git push -u origin feature-login", explain: "สร้าง branch บน GitHub และตั้ง upstream" },
    ],
    statusExamples: [
      { output: "On branch main", meaning: "ตอนนี้เรากำลังยืนอยู่บน main" },
      { output: "## feature-login", meaning: "status แบบสั้นบอกว่า branch ที่ active คือ feature-login" },
    ],
    commonConfusion:
      "branch ไม่ใช่สำเนาทั้งโฟลเดอร์ แต่เป็นตัวชี้เข้าไปในกราฟของ commit",
    nextConcept:
      "ต่อไป เรียนรู้ Pull Request: วิธีที่ทีมรีวิว branch ที่ push ขึ้นมาก่อนจะ merge เข้า main",
  },
  {
    id: "pull-request",
    number: 12,
    title: "Pull Request and Code Review",
    thaiTitle: "Pull Request และการรีวิวโค้ด",
    definition:
      "Pull Request = a GitHub review page that compares one branch against another branch before merging.",
    thaiExplanation:
      "Pull Request หรือ PR คือหน้าบน GitHub ที่เอา branch หนึ่งมาเทียบกับอีก branch เช่น compare: feature กับ base: main เพื่อให้ทีมรีวิวก่อน merge",
    whyItMatters:
      "ในบริษัท นักพัฒนามักไม่ push เข้า main โดยตรง แต่จะ push feature branch เปิด PR รับคอมเมนต์รีวิว แก้ branch แล้วค่อย merge หลังได้รับการอนุมัติ",
    diagramType: "pull-request",
    diagram: [
      { label: "feature branch", thai: "branch ที่แก้โค้ด", tone: "blue" },
      { label: "Pull Request", thai: "ขอรีวิวและขอ merge", tone: "amber" },
      { label: "main", thai: "branch หลักหลัง approve", tone: "green" },
    ],
    diagramCaption:
      "PR ไม่ใช่ commit ใหม่ของ Git ในตัวมันเอง แต่เป็น workflow รีวิวของ GitHub ที่ครอบ branch, commit, diff, checks และ merge เอาไว้",
    commands: [
      {
        label: "Create a feature branch",
        command: "git switch -c pr-demo-small",
        explain: "สร้าง branch ในเครื่องสำหรับงานที่จะให้รีวิว",
      },
      {
        label: "Commit the change",
        command: 'git add pr-demo-note.md\ngit commit -m "Add PR demo note"',
        explain: "บันทึกการแก้ไขเดโมในเครื่องบน feature branch",
      },
      {
        label: "Push branch for PR",
        command: "git push -u origin pr-demo-small",
        explain: "อัปโหลด branch ขึ้น GitHub เพื่อเปิด PR ได้",
      },
      {
        label: "PR comparison",
        command: "base: main\ncompare: pr-demo-small",
        explain: "GitHub เปรียบเทียบ feature branch กับ main และแสดง diff",
      },
    ],
    statusExamples: [
      {
        output: "Able to merge. These branches can be automatically merged.",
        meaning: "GitHub ไม่พบ conflict ระหว่าง branch ที่เทียบกับ base branch",
      },
      {
        output: "1 commit\n1 file changed\n3 additions\n0 deletions",
        meaning: "สรุปของ PR: เปลี่ยนไปมากแค่ไหนเมื่อเทียบกับ main",
      },
      {
        output: "Review changes: Comment / Approve / Request changes",
        meaning: "ผู้รีวิวคอมเมนต์ อนุมัติ หรือบล็อกการ merge ไว้จนกว่าจะ push การแก้ไขขึ้นมา",
      },
    ],
    commonConfusion:
      "PR ไม่เหมือนกับ merge PR คือคำขอรีวิว ส่วน merge คือสิ่งที่เกิดขึ้นหลังรีวิวผ่านแล้ว",
    nextConcept:
      "ต่อไป เรียนรู้ merge: สิ่งที่ GitHub ทำเมื่อ PR ผ่านและ branch เข้าไปรวมกับ main",
  },
  {
    id: "merge",
    number: 13,
    title: "Merge",
    thaiTitle: "Merge คือการรวม branch",
    definition: "Merge = combine another branch into the branch you are currently on.",
    thaiExplanation:
      "merge คือการเอางานจาก branch หนึ่งมารวมเข้ากับ branch ที่เรายืนอยู่ตอนนั้น branch ปัจจุบันคือผู้รับการรวม",
    whyItMatters:
      "merge รักษาประวัติ branch ของจริงไว้ และอาจสร้าง merge commit ที่จำ parent ทั้งสองฝั่งได้",
    diagramType: "merge",
    diagram: [
      { label: "main", thai: "branch ปัจจุบัน", tone: "green" },
      { label: "git merge feature", thai: "รวม feature เข้ามา", tone: "amber" },
      { label: "merged main", thai: "main มีงานทั้งสองฝั่ง", tone: "purple" },
    ],
    diagramCaption: "branch ที่เรากำลังยืนอยู่คือฝั่งที่รับการ merge",
    commands: [
      { label: "Merge feature into main", command: "git switch main\ngit merge feature", explain: "main รับงานมาจาก feature" },
      { label: "See history shape", command: "git log --oneline --graph --all", explain: "แสดงว่าประวัติเป็นแบบ merge commit หรือ fast-forward" },
    ],
    statusExamples: [
      { output: "Fast-forward", meaning: "Git แค่เลื่อนตัวชี้ branch ไปข้างหน้า" },
      { output: "Merge made by the 'ort' strategy.", meaning: "Git สร้าง merge commit เพื่อรวมประวัติเข้าด้วยกัน" },
    ],
    commonConfusion:
      "merge ไม่ได้แปลว่า main ชนะเสมอไป Git จะรวมส่วนที่รวมได้ และถามเราเมื่อมันตัดสินใจเองไม่ได้",
    nextConcept: "ต่อไป เรียนรู้ rebase: อีกวิธีในการรวมงานโดยการเขียนประวัติ branch ใหม่",
  },
  {
    id: "rebase",
    number: 14,
    title: "Rebase",
    thaiTitle: "Rebase คือการ replay commit บนฐานใหม่",
    definition: "Rebase = replay your branch commits on top of another branch.",
    thaiExplanation:
      "rebase คือการยก commit ของ branch เราไปเล่นซ้ำบนฐานใหม่ เช่น เอา feature ไปวางต่อท้าย main ล่าสุด",
    whyItMatters:
      "rebase ให้โค้ดสุดท้ายคล้ายกับ merge ได้ แต่บันทึกประวัติต่างกัน: เป็นเส้นตรงแทนที่จะเป็นการบรรจบของ branch",
    diagramType: "rebase",
    diagram: [
      { label: "main latest", thai: "ฐานใหม่", tone: "green" },
      { label: "replay commits", thai: "เล่น commit ซ้ำ", tone: "amber" },
      { label: "feature'", thai: "commit ID ใหม่", tone: "purple" },
    ],
    diagramCaption: "rebase เขียน commit ของ branch เราใหม่ commit X เดิมจะกลายเป็น commit X' ใหม่",
    commands: [
      { label: "Rebase feature on main", command: "git switch feature\ngit rebase main", explain: "ย้ายงานของ feature ไปต่อท้าย main ล่าสุด" },
      { label: "Continue after fixing conflict", command: "git rebase --continue", explain: "เล่น commit ต่อหลังจากเราแก้ conflict เสร็จ" },
      { label: "Abort rebase", command: "git rebase --abort", explain: "กลับไปยังสถานะก่อนเริ่ม rebase" },
    ],
    statusExamples: [
      {
        output: "Successfully rebased and updated refs/heads/feature.",
        meaning: "Git เล่น commit ของ feature ซ้ำบนฐานใหม่แล้ว",
      },
      {
        output: "CONFLICT (content): Merge conflict in README.md",
        meaning: "Git ต้องให้เราเลือกโค้ดสุดท้ายก่อนจะไปต่อ",
      },
    ],
    commonConfusion:
      "rebase ไม่ใช่การมองข้าม main แต่ main จะกลายเป็นฐานใหม่ แล้ว commit ของเราจะถูกเล่นซ้ำต่อจากนั้น",
    nextConcept: "ต่อไป เรียนรู้ conflict: สิ่งที่เกิดขึ้นเมื่อ Git รวมการเปลี่ยนแปลงอย่างปลอดภัยไม่ได้",
  },
  {
    id: "conflict",
    number: 15,
    title: "Conflict",
    thaiTitle: "Conflict คือจุดที่ Git ตัดสินใจแทนเราไม่ได้",
    definition:
      "Conflict = Git found two different changes in the same area and needs a human decision.",
    thaiExplanation:
      "conflict คือสถานการณ์ที่สอง branch แก้บริเวณเดียวกันต่างกัน Git ไม่รู้ว่าควรเลือกฝั่งไหน จึงให้เราตัดสินใจ",
    whyItMatters:
      "conflict เป็นเรื่องปกติในการทำงานเป็นทีม ทักษะที่ต้องมีคืออ่านทั้งสองเวอร์ชัน เลือกโค้ดสุดท้าย แล้วบอก Git ว่าไฟล์นี้ resolved แล้ว",
    diagramType: "conflict",
    diagram: [
      { label: "your change", thai: "ฝั่งเรา", tone: "blue" },
      { label: "same lines", thai: "แก้ที่เดียวกัน", tone: "amber" },
      { label: "their change", thai: "อีกฝั่ง", tone: "purple" },
    ],
    diagramCaption: "conflict ไม่ใช่ repo พัง แต่เป็น Git ที่กำลังขอให้เราตัดสินใจ",
    commands: [
      { label: "Finish merge conflict", command: "git add README.md\ngit commit", explain: "stage ไฟล์ที่แก้เสร็จแล้ว จากนั้นปิด merge commit" },
      { label: "Finish rebase conflict", command: "git add README.md\ngit rebase --continue", explain: "stage ไฟล์ที่แก้เสร็จแล้ว จากนั้นเล่น commit ต่อ" },
    ],
    statusExamples: [
      {
        output: "<<<<<<< HEAD\nyour version\n=======\ntheir version\n>>>>>>> feature",
        meaning: "เครื่องหมาย conflict แสดงสองเวอร์ชันที่ Git เลือกแทนเราไม่ได้",
      },
      { output: "both modified: README.md", meaning: "ทั้งสอง branch แก้ไฟล์เดียวกัน" },
    ],
    commonConfusion:
      "อย่า commit ทั้งเครื่องหมาย conflict ให้แก้ไฟล์ให้เป็นเวอร์ชันสุดท้ายที่ถูกต้องก่อน",
    nextConcept:
      "ต่อไป ปิดท้ายด้วย cheat sheet ลำดับงานประจำวันที่ผู้เรียนทำตามได้อย่างปลอดภัย",
  },
  {
    id: "cheat-sheet",
    number: 16,
    title: "Daily Workflow Cheat Sheet",
    thaiTitle: "สรุปลำดับใช้งานประจำวัน",
    definition: "Daily Git workflow = check state, review changes, stage, commit, then push.",
    thaiExplanation:
      "ลำดับใช้งาน Git ทุกวันคือดูสถานะก่อน ตรวจว่าแก้อะไร เลือกสิ่งที่จะบันทึก commit แล้วค่อย push",
    whyItMatters:
      "ความผิดพลาดของ Git ส่วนใหญ่เกิดจากการรันคำสั่งโดยไม่เช็คสถานะก่อน สอนผู้เรียนให้ทำ git status เป็นนิสัยอันดับแรก",
    diagramType: "cheat-sheet",
    diagram: [
      { label: "status", thai: "ดูสถานะ", tone: "blue" },
      { label: "add", thai: "เลือก", tone: "amber" },
      { label: "commit", thai: "บันทึก", tone: "green" },
      { label: "push", thai: "ส่งขึ้น", tone: "purple" },
    ],
    diagramCaption: "นี่คือเส้นทางที่ปลอดภัยสำหรับมือใหม่ ตั้งแต่การแก้ในเครื่องไปจนถึง GitHub",
    commands: [
      { label: "1. Check", command: "git status --short --branch", explain: "รู้ว่าอยู่ branch ไหนและมีไฟล์อะไรเปลี่ยนบ้าง" },
      { label: "2. Review", command: "git diff", explain: "อ่านการเปลี่ยนแปลงก่อนจะ stage" },
      { label: "3. Stage", command: "git add README.md", explain: "เลือกว่าอะไรจะเข้า commit ถัดไป" },
      { label: "4. Commit", command: 'git commit -m "Update README"', explain: "บันทึกสิ่งที่ stage ไว้ลงในเครื่อง" },
      { label: "5. Push over SSH", command: "git push", explain: "เผยแพร่ commit ในเครื่องผ่าน SSH remote ที่ตั้งค่าไว้" },
    ],
    statusExamples: [
      { output: " M file", meaning: "เปลี่ยนแล้วแต่ยังไม่ stage: ใช้ add หรือ restore" },
      { output: "M  file", meaning: "stage แล้ว: commit ต่อได้เลย" },
      { output: "[ahead 1]", meaning: "commit ในเครื่องแล้ว: push ต่อได้เลย" },
    ],
    commonConfusion:
      "อย่าท่องลำดับคำสั่งแบบหลับหูหลับตา ให้อ่าน git status ก่อน แล้วค่อยเลือกคำสั่งถัดไป",
    nextConcept:
      "หลังจากผู้เรียนเข้าใจ flow นี้แล้ว ให้ฝึกกับ repo จริง และให้พวกเขาบอกสถานะหลังรันแต่ละคำสั่ง",
  },
];
