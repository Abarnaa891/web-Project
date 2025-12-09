// js/data.js

const learningModules = [
    {
        id: 'phishing-awareness',
        title: 'Phishing Awareness: Don\'t Get Hooked!',
        shortDescription: 'Learn to identify and avoid phishing, the most common type of cyber attack.',
        fullContent: `
            <p>Phishing is a deceptive attempt to trick you into revealing sensitive information like usernames, passwords, and credit card details, often for malicious reasons. It's typically done through emails, text messages (smishing), or phone calls (vishing).</p>
            <h4>Common Characteristics of Phishing Emails:</h4>
            <ul>
                <li><strong>Sense of Urgency:</strong> "Your account will be suspended!"</li>
                <li><strong>Generic Greetings:</strong> "Dear Customer" instead of your name.</li>
                <li><strong>Suspicious Links/Attachments:</strong> Check the URL before clicking.</li>
                <li><strong>Grammar and Spelling Errors:</strong> Often a giveaway.</li>
                <li><strong>Requests for Personal Info:</strong> Legitimate organizations rarely ask for passwords via email.</li>
            </ul>
            <h4>How to Protect Yourself:</h4>
            <ol>
                <li><strong>Verify the Sender:</strong> Check the email address carefully.</li>
                <li><strong>Hover Before You Click:</strong> On links, check the actual URL.</li>
                <li><strong>Don't Be Pressured:</strong> Urgent requests should raise red flags.</li>
                <li><strong>Use Multi-Factor Authentication (MFA):</strong> Adds an extra layer of security.</li>
                <li><strong>Keep Software Updated:</strong> Patches fix vulnerabilities.</li>
                <li><strong>Report Suspicious Activity:</strong> To your IT department or email provider.</li>
            </ol>
        `,
        image: 'assets/images/phishing.png',
        tags: ['email', 'scam', 'deception', 'mfa'],
        quizId: 'phishing-quiz' // Link to a specific quiz
    },
    {
        id: 'strong-passwords',
        title: 'Crafting Strong Passwords & Using Managers',
        shortDescription: 'Discover how to create uncrackable passwords and manage them securely.',
        fullContent: `
            <p>Strong passwords are your first line of defense online. But what makes a password truly strong, and how can you remember dozens of them?</p>
            <h4>Characteristics of Strong Passwords:</h4>
            <ul>
                <li><strong>Length:</strong> Aim for 12+ characters. Longer is always better.</li>
                <li><strong>Complexity:</strong> Mix uppercase and lowercase letters, numbers, and symbols.</li>
                <li><strong>Uniqueness:</strong> Never reuse passwords across different accounts.</li>
                <li><strong>Randomness:</strong> Avoid easily guessable information like names, birthdays, or common words.</li>
            </ul>
            <h4>Password Managers: Your Best Friend</h4>
            <p>A password manager is a secure digital vault that stores all your passwords and other sensitive information. You only need to remember one strong master password to unlock it.</p>
            <p>It can:</p>
            <ul>
                <li>Generate strong, random, unique passwords for you.</li>
                <li>Automatically fill in login credentials.</li>
                <li>Encrypt and secure your data.</li>
                <li>Alert you if your passwords have been part of a data breach.</li>
            </ul>
            <h4>Recommended Practices:</h4>
            <ol>
                <li>Use a reputable password manager (e.g., LastPass, 1Password, Bitwarden).</li>
                <li>Enable Multi-Factor Authentication (MFA) on your password manager.</li>
                <li>Periodically review your passwords and update weak ones.</li>
            </ol>
        `,
        image: 'assets/images/password.png',
        tags: ['security', 'authentication', 'mfa', 'password manager'],
        quizId: 'passwords-quiz'
    },
    {
        id: 'malware-protection',
        title: 'Malware Protection: Staying Safe from Viruses & More',
        shortDescription: 'Understand different types of malware and essential protection strategies.',
        fullContent: `
            <p>Malware (malicious software) is a broad term for any software designed to damage, disable, or gain unauthorized access to computer systems. This includes viruses, worms, ransomware, spyware, and adware.</p>
            <h4>Types of Malware:</h4>
            <ul>
                <li><strong>Virus:</strong> Attaches to legitimate programs and spreads when excuted.</li>
                <li><strong>Worm:</strong> Replicates itself to spread to other computers, often without user interaction.</li>
                <li><strong>Ransomware:</strong> Encrypts files and demands payment for their release.</li>
                <li><strong>Spyware:</strong> Collects information about users without their knowledge.</li>
                <li><strong>Adware:</strong> Displays unwanted advertisements, often bundled with other software.</li>
            </ul>
            <h4>Protection Strategies:</h4>
            <ol>
                <li><strong>Antivirus Software:</strong> Install and keep updated. Run regular scans.</li>
                <li><strong>Firewall:</strong> Use a software or hardware firewall to control network traffic.</li>
                <li><strong>Software Updates:</strong> Apply operating system and application updates immediately.</li>
                <li><strong>Be Careful with Downloads:</strong> Only download from trusted sources.</li>
                <li><strong>Backup Your Data:</strong> Regularly back up important files to an external drive or cloud storage.</li>
                <li><strong>Avoid Suspicious Links/Attachments:</strong> As discussed in Phishing Awareness.</li>
            </ol>
        `,
        image: 'assets/images/malware.png',
        tags: ['virus', 'ransomware', 'antivirus', 'firewall', 'backup'],
        quizId: 'malware-quiz'
    },
    {
        id: 'wi-fi-security',
        title: 'Public Wi-Fi Safety: Connect with Caution',
        shortDescription: 'Learn the risks of public Wi-Fi and how to protect your data.',
        fullContent: `
            <p>Public Wi-Fi networks in cafes, airports, and hotels are convenient, but they often lack strong security, making your data vulnerable to interception by cybercriminals.</p>
            <h4>Risks of Public Wi-Fi:</h4>
            <ul>
                <li><strong>Man-in-the-Middle Attacks:</strong> Attackers can intercept data between you and the website.</li>
                <li><strong>Malware Distribution:</strong> Some public networks can be manipulated to spread malware.</li>
                <li><strong>Snooping:</strong> Others on the same network might be able to see your unencrypted traffic.</li>
                <li><strong>Fake Wi-Fi Hotspots:</strong> Attackers create legitimate-looking hotpsots to trick users.</li>
            </ul>
            <h4>How to Stay Safe:</h4>
            <ol>
                <li><strong>Use a VPN:</strong> A Virtual Private Network encrypts your internet traffic, keeping it private.</li>
                <li><strong>Stick to HTTPS Websites:</strong> The "S" means secure (encrypted) connection.</li>
                <li><strong>Avoid Sensitive Transactions:</strong> Don't do online banking or shopping on public Wi-Fi.</li>
                <li><strong>Turn Off File Sharing:</strong> Disable network sharing features.</li>
                <li><strong>Disable Auto-Connect:</strong> Prevent your device from automatically joining networks.</li>
                <li><strong>Verify Hotspot Names:</strong> Confirm the official name with staff.</li>
            </ol>
        `,
        image: 'assets/images/wifi.png',
        tags: ['network', 'privacy', 'vpn', 'encryption'],
        quizId: 'wifi-quiz'
    },
    {
        id: 'data-privacy',
        title: 'Data Privacy: Understanding Your Digital Footprint',
        shortDescription: 'Explore how your personal data is used online and how to manage your privacy settings.',
        fullContent: `
            <p>In the digital age, your personal data is constantly being collected, stored, and analyzed by companies, apps, and websites. Understanding your data footprint and how to manage it is crucial for privacy.</p>
            <h4>What is Your Digital Footprint?</h4>
            <p>It's the trail of data you leave behind from your online activities. This includes social media posts, browsing history, online purchases, location data, and app usage.</p>
            <h4>Why Data Privacy Matters:</h4>
            <ul>
                <li><strong>Prevent Identity Theft:</strong> Protect personal details from falling into wrong hands.</li>
                <li><strong>Avoid Targeted Advertising:</strong> Limit how companies track and target you.</li>
                <li><strong>Control Your Narrative:</strong> Manage what information is publicly available about you.</li>
                <li><strong>Combat Discrimination:</strong> Prevent algorithms from making biased decisions based on your data.</li>
            </ul>
            <h4>Managing Your Privacy:</h4>
            <ol>
                <li><strong>Review Privacy Settings:</strong> Regularly check settings on social media, apps, and browsers.</li>
                <li><strong>Read Privacy Policies:</strong> Understand what data is collected and how it's used.</li>
                <li><strong>Use Strong Passwords & MFA:</strong> Essential for all accounts.</li>
                <li><strong>Be Mindful of What You Share:</strong> Think twice before posting personal information.</li>
                <li><strong>Use Privacy-Focused Tools:</strong> VPNs, privacy-oriented browsers, ad blockers.</li>
                <li><strong>Opt-Out:</strong> Wherever possible, opt out of data sharing and targeted ads.</li>
            </ol>
        `,
        image: 'assets/images/dataprivacy.png',
        tags: ['privacy', 'gdpr', 'identity', 'social media'],
        quizId: 'data-privacy-quiz'
    }
];


const quizzes = [
    {
        id: 'phishing-quiz',
        title: 'Phishing Awareness Quiz',
        description: 'Test your ability to spot and avoid phishing scams.',
        questions: [
            {
                question: 'Which of the following is a common characteristic of a phishing email?',
                options: [
                    'Personalized greeting using your full name',
                    'A sense of urgency or threat if you don\'t act immediately',
                    'Links that clearly match the company\'s official domain',
                    'Requesting you to call a known customer service number'
                ],
                answer: 'A sense of urgency or threat if you don\'t act immediately',
                explanation: 'Phishing emails often create urgency to make you panic and act without thinking. Legitimate companies rarely use threats.'
            },
            {
                question: 'You receive an email from your "bank" asking you to click a link to verify your account due to suspicious activity. What should you do?',
                options: [
                    'Immediately click the link to secure your account.',
                    'Reply to the email asking for more information.',
                    'Hover over the link to check the URL, then navigate directly to your bank\'s official website.',
                    'Ignore it; it\'s probably spam.'
                ],
                answer: 'Hover over the link to check the URL, then navigate directly to your bank\'s official website.',
                explanation: 'Always verify suspicious links by hovering (without clicking) to see the actual URL. It\'s safest to directly type your bank\'s URL into your browser.'
            },
            {
                question: 'What is "Smishing"?',
                options: [
                    'Phishing through social media platforms.',
                    'Phishing through SMS text messages.',
                    'Phishing through voice calls.',
                    'Phishing that targets senior citizens specifically.'
                ],
                answer: 'Phishing through SMS text messages.',
                explanation: 'Smishing is a portmanteau of SMS and phishing, referring to phishing attempts made via text messages.'
            },
            {
                question: 'Which is NOT a red flag for a phishing attempt?',
                options: [
                    'Grammatical errors and typos.',
                    'An email from an unknown sender with an attachment.',
                    'A generic greeting like "Dear User".',
                    'An email confirming a transaction you explicitly made.'
                ],
                answer: 'An email confirming a transaction you explicitly made.',
                explanation: 'If you made a transaction and receive a confirmation, that\'s a normal communication. Other options are typical phishing red flags.'
            }
        ]
    },
    {
        id: 'passwords-quiz',
        title: 'Strong Passwords & Password Managers Quiz',
        description: 'How well do you guard your digital keys?',
        questions: [
            {
                question: 'What is the minimum recommended length for a strong password?',
                options: [
                    '8 characters',
                    '10 characters',
                    '12 characters',
                    '6 characters'
                ],
                answer: '12 characters',
                explanation: 'While 8-10 is bare minimum, 12 or more characters greatly increases security against brute-force attacks.'
            },
            {
                question: 'Why is it recommended to use a different password for every online account?',
                options: [
                    'It helps you remember them better.',
                    'It prevents cybercriminals from gaining access to all your accounts if one is compromised.',
                    'It\'s a requirement by most websites.',
                    'It makes your browser run faster.'
                ],
                answer: 'It prevents cybercriminals from gaining access to all your accounts if one is compromised.',
                explanation: 'Reusing passwords is a major security risk. If one service is breached, all accounts using that password become vulnerable.'
            },
            {
                question: 'What is a primary benefit of using a password manager?',
                options: [
                    'It automatically logs you out of all websites after a set time.',
                    'It encrypts your internet traffic.',
                    'It generates and securely stores complex, unique passwords for all your accounts.',
                    'It blocks all pop-up ads.'
                ],
                answer: 'It generates and securely stores complex, unique passwords for all your accounts.',
                explanation: 'Password managers streamline the process of creating and managing strong, unique passwords, making strong security practical.'
            },
            {
                question: 'Which of the following is NOT a good characteristic for a strong password?',
                options: [
                    'Includes a mix of uppercase and lowercase letters.',
                    'Contains numbers and symbols.',
                    'Is a phrase like "Ilovesecurity!"',
                    'Is your pet\'s name followed by your birth year.'
                ],
                answer: 'Is your pet\'s name followed by your birth year.',
                explanation: 'Personal information like pet names, birthdays, or family names are highly guessable and should be avoided in passwords.'
            }
        ]
    },
    {
        id: 'malware-quiz',
        title: 'Malware Protection Quiz',
        description: 'How well can you identify and protect against malicious software?',
        questions: [
            {
                question: 'What is ransomware?',
                options: [
                    'Software that displays unwanted advertisements.',
                    'Software that records your keystrokes and sends them to an attacker.',
                    'Malware that encrypts your files and demands payment for their release.',
                    'A type of virus that infects email attachments.'
                ],
                answer: 'Malware that encrypts your files and demands payment for their release.',
                explanation: 'Ransomware holds your data hostage by encrypting it, demanding a ransom (usually cryptocurrency) for the decryption key.'
            },
            {
                question: 'Which of these is the most effective way to protect against malware?',
                options: [
                    'Downloading software only from official app stores or trusted websites.',
                    'Browsing the internet using "Incognito" mode.',
                    'Disabling your firewall to improve internet speed.',
                    'Opening all email attachments from unknown senders to check for content.'
                ],
                answer: 'Downloading software only from official app stores or trusted websites.',
                explanation: 'Trusted sources are less likely to distribute malware. Untrusted sources, disabling firewalls, and opening unknown attachments are highly risky.'
            },
            {
                question: 'What is the purpose of an antivirus program?',
                options: [
                    'To block unwanted pop-up ads.',
                    'To scan for, detect, and remove malicious software.',
                    'To speed up your internet connection.',
                    'To manage your email inbox.'
                ],
                answer: 'To scan for, detect, and remove malicious software.',
                explanation: 'Antivirus software is specifically designed to protect against various types of malware by scanning files and monitoring system behavior.'
            },
            {
                question: 'Why is it important to regularly back up your data?',
                options: [
                    'Backups help improve your computer\'s performance.',
                    'To recover your files in case of data loss due to malware, hardware failure, or accidental deletion.',
                    'Backups free up space on your primary hard drive.',
                    'To ensure your data is accessible from anywhere in the world.'
                ],
                answer: 'To recover your files in case of data loss due to malware, hardware failure, or accidental deletion.',
                explanation: 'Regular backups are crucial for data recovery, especially against ransomware attacks, hardware failures, or accidental data deletion.'
            }
        ]
    },
    {
        id: 'wifi-quiz',
        title: 'Public Wi-Fi Safety Quiz',
        description: 'Are you connecting securely?',
        questions: [
            {
                question: 'What is the biggest security concern when using public Wi-Fi?',
                options: [
                    'Slow internet speeds.',
                    'The risk of a Man-in-the-Middle (MitM) attack.',
                    'Running out of battery faster.',
                    'Too many advertisements.'
                ],
                answer: 'The risk of a Man-in-the-Middle (MitM) attack.',
                explanation: 'On unsecured public Wi-Fi, attackers can intercept data between your device and the internet, also known as a Man-in-the-Middle attack.'
            },
            {
                question: 'Which tool is most recommended to protect your data on public Wi-Fi?',
                options: [
                    'An ad-blocker.',
                    'A Virtual Private Network (VPN).',
                    'A powerful antivirus software.',
                    'A password manager.'
                ],
                answer: 'A Virtual Private Network (VPN).',
                explanation: 'A VPN encrypts your entire internet connection, making it much harder for others on the public network to snoop on your data.'
            },
            {
                question: 'You are connected to public Wi-Fi. Which action should you generally AVOID?',
                options: [
                    'Checking the weather.',
                    'Browsing news websites.',
                    'Logging into your online banking account.',
                    'Sending an email through Gmail (which uses HTTPS).'
                ],
                answer: 'Logging into your online banking account.',
                explanation: 'Sensitive activities like online banking should be avoided on public Wi-Fi, even with HTTPS, unless you are using a VPN, due to various potential network vulnerabilities.'
            },
            {
                question: 'What does HTTPS in a website address signify?',
                options: [
                    'Hyper Text Transfer Protocol Secure.',
                    'High-speed Internet Transfer System.',
                    'Home Page Transfer Standard.',
                    'Hyperlink Tracking & Protection System.'
                ],
                answer: 'Hyper Text Transfer Protocol Secure.',
                explanation: 'HTTPS indicates that the connection between your browser and the website is encrypted and secure, protecting data in transit.'
            }
        ]
    },
    {
        id: 'data-privacy-quiz',
        title: 'Data Privacy Quiz',
        description: 'How well do you manage your digital footprint?',
        questions: [
            {
                question: 'What is a "digital footprint"?',
                options: [
                    'The amount of data stored on your device.',
                    'The trail of data you leave behind from your online activities.',
                    'A biometric authentication method.',
                    'The physical location of data servers.'
                ],
                answer: 'The trail of data you leave behind from your online activities.',
                explanation: 'Your digital footprint includes all the data you generate and leave online, such as social media posts, browsing history, and online purchases.'
            },
            {
                question: 'Why is it important to regularly review privacy settings on social media and apps?',
                options: [
                    'To improve app performance.',
                    'To ensure your data is shared only with who you intend, and to limit data collection.',
                    'To receive more personalized ads.',
                    'To automatically delete old posts.'
                ],
                answer: 'To ensure your data is shared only with who you intend, and to limit data collection.',
                explanation: 'Privacy settings often default to more public or data-sharing options, so reviewing them allows you to control your personal information.'
            },
            {
                question: 'Which of these is a good practice for reducing your digital footprint?',
                options: [
                    'Using the same password for all accounts to simplify management.',
                    'Sharing personal details freely on public forums.',
                    'Being mindful of what you post and share online.',
                    'Accepting all cookie requests without reading them.'
                ],
                answer: 'Being mindful of what you post and share online.',
                explanation: 'Carefully considering what personal information you share is a key step in managing your digital footprint and protecting your privacy.'
            },
            {
                question: 'What is Multi-Factor Authentication (MFA)?',
                options: [
                    'A password that uses multiple types of characters (letters, numbers, symbols).',
                    'A security measure that requires two or more verification factors to gain access to an account.',
                    'A system that allows multiple users to log in to one account simultaneously.',
                    'A tool for managing multiple social media accounts.'
                ],
                answer: 'A security measure that requires two or more verification factors to gain access to an account.',
                explanation: 'MFA adds a layer of security beyond just a password, typically requiring something you know (password), something you have (phone), or something you are (fingerprint).'
            }
        ]
    }
];