import Footer from '../components/Footer';
import Header from '../components/Header';
import '../App.css'; // Assuming you have some global styles

const EnglishPage = () => {
  const sections = [
    {
      id: 1,
      title: "Understanding AI Agents: The Core Concept",
      icon: "fas fa-brain",
      content: (
        <>
          <p>An AI agent is a system that can <strong>reason, plan, and take actions on its own based on information it's given</strong>. It functions much like a <strong>digital employee</strong> that can think, remember, and get tasks done, adapting as circumstances change and managing workflows.</p>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6 rounded-r-lg">
            <h4 className="text-yellow-800 font-semibold mb-2">What an AI Agent is NOT:</h4>
            <p className="mb-3 text-black">It's crucial to distinguish an AI agent from a simple automation.</p>
            <ul className="list-disc pl-6 space-y-2 text-black">
              <li><strong>Automation</strong> involves <strong>predefined, fixed steps</strong> that run from A to B to C without reasoning. Even complex automations that use AI are not agents if they follow a static, rule-based process.</li>
              <li>An AI agent, by contrast, is <strong>dynamic, flexible, and capable of reasoning</strong>, making decisions on the fly.</li>
            </ul>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6 rounded-r-lg">
            <h4 className="text-green-800 font-semibold mb-2">Example:</h4>
            <p className='text-black'>A weather agent asked "Should I bring an umbrella today?" would notice it needs weather data, call an API, check for rain, and craft a response based on the forecast – demonstrating reasoning and adaptation.</p>
          </div>
        </>
      )
    },
    {
      id: 2,
      title: "Key Components of an AI Agent",
      icon: "fas fa-cogs",
      content: (
        <>
          <p>Every AI agent, from the simplest to the most advanced, relies on three core components:</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-brain text-xl"></i>
                The Brain (LLM)
              </h4>
              <p className="text-slate-700">This is the powerhouse, handling <strong>reasoning, planning, and language generation</strong>. Examples include ChatGPT, Claude, and Google Gemini.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-memory text-xl"></i>
                Memory
              </h4>
              <p className="text-slate-700 mb-3">This component gives the agent the ability to <strong>remember past interactions and use that context to make better decisions</strong>. It can remember previous steps in a conversation or pull information from external sources like documents or databases.</p>
              <p className="text-slate-700">The "context window length" determines how many previous messages or interactions the agent remembers.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-tools text-xl"></i>
                Tools
              </h4>
              <p className="text-slate-700 mb-3">These are how the agent <strong>interacts with the outside world</strong>. Tools typically fall into three categories:</p>
              <ul className="list-disc pl-6 space-y-1 text-slate-700">
                <li>Retrieving data or context</li>
                <li>Taking action</li>
                <li>Orchestration</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-indigo-800 mt-8 mb-4">Tool Categories in Detail:</h3>
          <ul className="list-disc pl-6 space-y-2 text-black">
            <li><strong>Retrieving data or context</strong>: Such as searching the web or pulling information from documents.</li>
            <li><strong>Taking action</strong>: Like sending an email, updating a database, or creating a calendar event.</li>
            <li><strong>Orchestration</strong>: Calling other agents, triggering workflows, or chaining actions together.</li>
          </ul>
          <p className="mt-3 text-black">Tools can include common services (Gmail, Google Sheets, Slack) or specialized ones (NASA's API, math solvers).</p>
        </>
      )
    },
    {
      id: 3,
      title: "Types of AI Agent Systems",
      icon: "fas fa-network-wired",
      content: (
        <ul className="list-disc pl-6 space-y-3 text-black">
          <li><strong>Single Agent Systems</strong>: This is the best starting point and often all you need.</li>
          <li><strong>Multi-Agent Systems</strong>: More complex setups where one agent acts as a manager, delegating tasks to other specialized agents (e.g., one for research, one for sales, one for customer support). This mirrors how humans structure organizations.</li>
        </ul>
      )
    },
    {
      id: 4,
      title: "Setting Guardrails",
      icon: "fas fa-shield-alt",
      content: (
        <>
          <p className='text-black'>Guardrails are essential for preventing your agent from <strong>hallucinating, getting stuck in loops, or making bad decisions</strong>. For business applications, guardrails are critical to ensure security and user experience, preventing actions like unauthorized refunds.</p>

          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-4">Key Guardrail Considerations:</h3>
          <div className="flex flex-wrap gap-2 my-4 text-black">
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">Prevent Hallucinations</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">Avoid Infinite Loops</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">Ensure Security</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">Maintain User Experience</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">Prevent Unauthorized Actions</div>
          </div>

          <p className='text-black'>The process involves identifying risks and edge cases, then optimizing for security and user experience, and adjusting guardrails over time.</p>
        </>
      )
    },
    {
      id: 5,
      title: "Understanding Technical Concepts",
      icon: "fas fa-code",
      content: (
        <>
          <p className='text-black'>Even if you have zero coding experience, understanding these terms is helpful for building agents:</p>

          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">API (Application Programming Interface)</h3>
          <p className='text-black'>This is <strong>how different software systems talk to each other</strong> and share information or actions. Think of it like a vending machine: you press a button (make a request), and it gives you something back (a response).</p>

          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">HTTP Request (Hypertext Transfer Protocol Request)</h3>
          <p className='text-black'>This is the <strong>actual action of pressing the button</strong> on the API "vending machine". The API defines what requests are possible, and an HTTP request is sending a specific request using one of those options.</p>

          <ul className="list-disc pl-6 space-y-2 my-4 text-black">
            <li><strong>GET request</strong>: Pulls information (e.g., checking weather, loading a YouTube video)</li>
            <li><strong>POST request</strong>: Sends information (e.g., submitting a form, sending a prompt to ChatGPT)</li>
          </ul>

          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">Function</h3>
          <p className='text-black'>This is a <strong>specific action available through an API</strong>, such as "get weather" or "create event". It's what your agent calls when it sends a request.</p>
        </>
      )
    },
    {
      id: 6,
      title: "Real-World Applications",
      icon: "fas fa-lightbulb",
      content: (
        <>
          <p className='text-black'>AI agents are not futuristic; they are tools you can build now. Examples include:</p>

          <ul className="list-disc pl-6 space-y-2 mt-4 text-black">
            <li>An AI assistant that reads emails and summarizes tasks.</li>
            <li>A social media manager that generates and posts content.</li>
            <li>A customer support agent that checks a knowledge base and replies to questions.</li>
            <li>A research assistant that fetches real-time data and turns it into insights.</li>
            <li>A personal travel planner that checks prices, weather, and recommends packing.</li>
          </ul>
        </>
      )
    },
    {
      id: 7,
      title: "Building Your AI Agent Step-by-Step",
      icon: "fas fa-project-diagram",
      content: (
        <>
          <p className='text-black'>The video demonstrates building an agent using N8N, a powerful tool with a visual interface that requires no coding.</p>

          <div className="space-y-8 mt-6">
            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">Getting Started with N8N</h3>
              <ol className="list-decimal pl-6 space-y-2 text-black">
                <li><strong>Choose a Platform</strong>: N8N is recommended for its visual interface, affordability, and free trial/open-source option.</li>
                <li><strong>Start a New Project/Workflow</strong>: In N8N, this is like creating a new folder for organizing your workflows. Click "start from scratch".</li>
                <li><strong>Add a Trigger Node</strong>: This defines when your agent workflow begins.
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>For a daily scheduled agent, select "On a Schedule" and set the desired time (e.g., 5 a.m.).</li>
                    <li>For an interactive agent, you could use "On Chat Messages" to chat directly with it.</li>
                  </ul>
                </li>
                <li><strong>Add the AI Agent Node</strong>: This is the central node where your agent's brain, memory, and tools are configured. Drag and drop it onto the canvas and connect it to your trigger node.</li>
              </ol>
            </div>

            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">Setting Up the Agent's Core Components</h3>
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Connect the Brain (LLM)</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>In the AI agent node settings, go to "chat model" and click the plus icon.</li>
                <li>Select your desired LLM (e.g., OpenAI, Claude, Google Gemini).</li>
                <li>Create new credentials: For OpenAI, you'll need to go to <code className="bg-slate-100 px-1 rounded">platform.openai.com/settings</code>, create a new secret API key, copy it, and paste it into N8N.</li>
                <li>Fund your account: If it's your first time with the OpenAI API, you'll need to add credit to your billing tab.</li>
                <li>Choose a model: GPT-4 Mini is a good default for many builds.</li>
              </ul>

              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Set Up Memory</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>Go to "memory" in the AI agent node and click the plus button.</li>
                <li>Choose a memory option: "Simple Memory" is good for temporary context during a single run.</li>
                <li>Set Context Window Length: This number (e.g., 5) determines how many previous messages or interactions the agent remembers.</li>
              </ul>

              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Add Tools</h4>
              <p className="mb-2 text-black">Each tool is a sub-node connected to the AI agent node.</p>
              <h5 className="font-medium text-slate-700 mb-2">Pre-built Integrations</h5>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>Click the plus icon to see a list of pre-built integrations (Google, Microsoft, Slack, Reddit, Notion, etc.).</li>
                <li>Connect Google Calendar: Search for "Google Calendar," select it, and click "Sign in with Google." Choose your account and approve permissions. Ensure it's set to the correct calendar.</li>
                <li>Connect OpenWeatherMap: Search for "weather," select "OpenWeatherMap." This requires an API key, similar to OpenAI. Create an account on <code className="bg-slate-100 px-1 rounded">openweather.org</code>, find your API keys, create a new one, copy it, and paste it into N8N. You can also adjust units (e.g., Fahrenheit) and enter your city.</li>
                <li>Connect Google Sheets: Select it, sign in with Google, and approve permissions. Specify the document name and sheet name (e.g., "trails" document, "runs" sheet).</li>
                <li>Connect Gmail: Sign in with Google and approve permissions. In the node settings, you can specify recipients (e.g., yourself). For subject and message, choose "let the model define this parameter" to allow the LLM to generate customized content.</li>
              </ul>

              <h5 className="font-medium text-slate-700 mt-4 mb-2">Custom Tools (HTTP Request)</h5>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>If a service isn't pre-built, you can connect it manually using an HTTP request node.</li>
                <li>Add an HTTP Request node: Search for "HTTP request" and add it. It defaults to a "get" request, which is often what you need.</li>
                <li>Obtain the API URL: Visit the service's website (e.g., airnow.gov), look for developer/API links, create an account, get an API key, and use their query tool to generate a full API URL.</li>
                <li>Paste the URL: Paste the generated URL into the HTTP request node.</li>
                <li>Optimize Response (Optional but Recommended): Check the "optimize response" box to tell N8N to auto-parse JSON data into items the LLM can easily use.</li>
              </ul>
            </div>

            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">Writing the Agent's Prompt</h3>
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Purpose of the Prompt</h4>
              <p className="mb-3 text-black">This is crucial; it tells the agent <strong>who it is, what its job is, what information it has access to, and how to act</strong>.</p>

              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Key Elements to Include</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li><strong>Role</strong>: What kind of assistant is it (e.g., personal assistant, customer service agent)</li>
                <li><strong>Task</strong>: What is it trying to accomplish (e.g., recommend a trail run)</li>
                <li><strong>Input</strong>: What data does it have access to (e.g., calendar, weather data, trail list)</li>
                <li><strong>Tools</strong>: Which actions can it take (e.g., check calendar, get weather, read Google Sheet, send email)</li>
                <li><strong>Constraints</strong>: What rules should it follow (e.g., only recommend runs based on conditions, allocate extra time for cool-down)</li>
                <li><strong>Output</strong>: What should the final result look like (e.g., an email with a trail suggestion)</li>
              </ul>

              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Generate the Prompt</h4>
              <p className="mb-3 text-black">The easiest way is to <strong>ask ChatGPT</strong> to write a structured prompt based on your agent's purpose and the elements above.</p>

              <h4 className="font-semibold text-slate-800 mt-4 mb-2">Integrate the Prompt</h4>
              <p className='text-black'>Go back to the AI agent node in N8N, change the prompt source to "define below," and paste your generated prompt into the box.</p>
            </div>

            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">Testing and Fine-Tuning Your Agent</h3>
              <ol className="list-decimal pl-6 space-y-2 text-black">
                <li><strong>Test the Workflow</strong>: Click "test workflow" in N8N to see if it runs.</li>
                <li><strong>Handle Errors</strong>:
                  <ul className="list-disc pl-6 mt-2 space-y-1 text-black">
                    <li>Screenshot errors and <strong>ask ChatGPT how to fix them</strong>. ChatGPT can provide step-by-step instructions and even the exact text to change.</li>
                    <li>Check API formatting: For example, if a city name is incorrect, verify the required format on the API's documentation.</li>
                  </ul>
                </li>
                <li><strong>Verify Output</strong>: After a successful run, check the intended output (e.g., your email inbox).</li>
                <li><strong>Fine-tune</strong>: You can adjust the prompt to refine formatting or specific details in the output.</li>
                <li><strong>Interact with the Agent (Optional)</strong>: If you set up a chat trigger, you can chat directly with your agent to test its reasoning and tool usage.</li>
              </ol>
            </div>
          </div>
        </>
      )
    },
    {
      id: 8,
      title: "Conclusion: Benefits and Next Steps",
      icon: "fas fa-flag-checkered",
      content: (
        <>
          <p className='text-black'>Building AI agents, even simple personal assistants, can <strong>save you significant time</strong>. Once comfortable, you can build more advanced agents for work or business, impacting areas like research, customer support, sales, and financial automations.</p>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6 rounded-r-lg">
            <h4 className="text-yellow-800 font-semibold mb-3">Key Takeaways:</h4>
            <ul className="list-disc pl-6 space-y-2 text-black">
              <li>Always remember to <strong>build the simplest thing that works</strong></li>
              <li>If an automation suffices, use that instead of an agent</li>
              <li>Start with single agent systems before moving to multi-agent systems</li>
              <li>Implement guardrails early to ensure security and reliability</li>
              <li>Iterate and improve based on real-world usage</li>
            </ul>
          </div>

          <p className='text-black'>With the knowledge from this guide, you're ready to start building your own AI agents and unlock new levels of productivity and automation!</p>
        </>
      )
    }
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Header */}
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Table of Contents */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-indigo-800 mb-6 flex items-center gap-3">
            <i className="fas fa-list"></i>
            Table of Contents
          </h2>
          <ul className="space-y-3">
            {sections.map((section) => (
              <li key={section.id} className="border-b border-slate-100 pb-3 last:border-b-0">
                <a
                  href={`#section${section.id}`}
                  className="text-slate-700 hover:text-indigo-600 font-medium flex items-center gap-3 transition-colors duration-200"
                >
                  <i className={section.icon}></i>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sections */}
        {sections.map((section) => (
          <section
            key={section.id}
            id={`section${section.id}`}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {section.id}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                {section.title}
              </h2>
            </div>
            <div className="ml-14">
              {section.content}
            </div>
          </section>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default EnglishPage;