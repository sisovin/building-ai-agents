import FooterKhmer from '../components/FooterKhmer';
import HeaderKhmer from '../components/HeaderKhmer';
import '../App.css'; // Assuming you have some global styles

const KhmerPage = () => {
  const sections = [
    {
      id: 1,
      title: "ការយល់​ដឹង​អំពី​ភ្នាក់ងារ AI៖ គោល​បំណង​ចម្បង",
      icon: "fas fa-brain",
      content: (
        <>
          <p className='text-black'>ភ្នាក់ងារ AI គឺជា​ប្រព័ន្ធ​ដែល​អាច <strong>សិក្សា ផែនការ និង​អន្តរកម្ម​ដោយ​ខ្លួន​ឯង​ដោយ​ផ្អែក​លើ​ព័ត៌មាន​ដែល​បាន​ផ្តល់​ឱ្យ</strong>។ វា​មាន​មុខងារ​ដូចជា <strong>បុគ្គលិក​ឌីជីថល</strong> ដែល​អាច​គិត ចងចាំ និង​បំពាក់​ភារកិច្ច ដោយ​ត្រូវ​បាន​លៃតម្រូវ​តាម​ស្ថានភាព និង​គ្រប់គ្រង​ដំណើរការ​ការងារ។</p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6 rounded-r-lg">
            <h4 className="text-yellow-800 font-semibold mb-2">ភ្នាក់ងារ AI មិន​មែន​ជា​អ្វី:</h4>
            <p className="mb-3 text-black">វាមាន​សារ​សំខាន់​ណាស់​ក្នុង​ការ​ស្តាយ​ភ្នាក់ងារ AI ពី​ការ​ដំណើរការ​ស្វ័យប្រវត្តិ។</p>
            <ul className="list-disc pl-6 space-y-2 text-black">
              <li><strong>ការដំណើរការ​ស្វ័យប្រវត្តិ</strong> គឺ​មាន <strong>ជំហាន​ដែល​បាន​កំណត់​ជាមុន</strong> ដែល​ដំណើរការ​ពី A ទៅ B ទៅ C ដោយ​គ្មាន​ការ​សិក្សា។ សូម្បី​ជា​ការ​ដំណើរការ​ស្វ័យប្រវត្តិ​ដែល​ស្មុគស្មាញ​ដែល​ប្រើ​ AI ក៏​មិន​មែន​ជា​ភ្នាក់ងារ​ដែរ ប្រសិនបើ​វា​បន្ត​ដំណើរការ​តាម​វិធីសាស្ត្រ​ដែល​បាន​កំណត់​ជាមុន។</li>
              <li>ភ្នាក់ងារ AI ដោយ​ផ្ទុយ​គ្នា គឺ <strong>មាន​ភាព​បត់បែន បត់ប្តឹង និង​អាច​សិក្សា</strong> ដោយ​សម្រេច​ចិត្ត​បាន​ត្រឹមត្រូវ។</li>
            </ul>
          </div>
          
          <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6 rounded-r-lg">
            <h4 className="text-green-800 font-semibold mb-2">ឧទាហរណ៍៖</h4>
            <p className='text-black'>ភ្នាក់ងារ​អាកាសធាតុ​ដែល​ត្រូវ​បាន​សួរ "តើ​ខ្ញុំ​គួរ​យក​ដង​ភ្លៀង​ទៅ​ជាមួយ​ខ្ញុំ​ថ្ងៃ​នេះ​ឬ​អត់?" នឹង​ស្តាយ​ថា​វាត្រូវការ​ទិន្នន័យ​អាកាសធាតុ ហើយ​ហៅ​ API ដើម្បី​ពិនិត្យ​មើល​ថា​មាន​ភ្លៀង​ឬ​អត់ និង​បង្កើត​ការ​ឆ្លើយតប​ដោយ​ផ្អែក​លើ​ការ​ព្យាករណ៍។</p>
          </div>
        </>
      )
    },
    {
      id: 2,
      title: "ធាតុ​សម្បទាន់​នៃ​ភ្នាក់ងារ AI",
      icon: "fas fa-cogs",
      content: (
        <>
          <p>ភ្នាក់ងារ AI និមួយៗ ពី​សាមញ្ញ​បំផុត​ទៅ​ដល់​ស្មុគស្មាញ​បំផុត គឺ​មាន​ធាតុ​សម្បទាន់​បី​ដូច​ខាង​ក្រោម៖</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-brain text-xl"></i>
                ខួរក្បាល (LLM)
              </h4>
              <p className="text-slate-700">នេះ​គឺ​ជា​ប្រព័ន្ធ​ដែល​មាន​សមត្ថភាព​ខ្ពស់ ដែល​គ្រប់គ្រង <strong>ការ​សិក្សា ការ​ផែនការ និង​ការ​បង្កើត​ភាសា</strong>។ ឧទាហរណ៍​ដូចជា ChatGPT, Claude និង Google Gemini។</p>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-memory text-xl"></i>
                អង្គចងចាំ
              </h4>
              <p className="text-slate-700 mb-3">ធាតុ​នេះ​ផ្តល់​សមត្ថភាព​ដល់​ភ្នាក់ងារ ដើម្បី <strong>ចងចាំ​ការ​អន្តរកម្ម​កន្លង​មក និង​ប្រើ​ប្រាស់​បរិបទ​ដើម្បី​សម្រេច​ចិត្ត​ដែល​ល្អ​ជាង​មុន</strong>។ វា​អាច​ចងចាំ​ជំហាន​មុន​នៃ​ការ​សន្ទនា ឬ​ទាញ​យក​ព័ត៌មាន​ពី​ប្រភព​ខាង​ក្រៅ​ដូចជា​ឯកសារ ឬ​មូលដ្ឋាន​ទិន្នន័យ។</p>
              <p className="text-slate-700">"ប្រវែង​បង្អួច​បរិបទ" កំណត់​ចំនួន​សារ ឬ​ការ​អន្តរកម្ម​មុន​ដែល​ភ្នាក់ងារ​ចងចាំ។</p>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h4 className="text-indigo-600 font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-tools text-xl"></i>
                ឧបករណ៍
              </h4>
              <p className="text-slate-700 mb-3">នេះ​គឺ​ជា​វិធីសាស្ត្រ​ដែល​ភ្នាក់ងារ <strong>អន្តរកម្ម​ជាមួយ​ពិភពលោក​ខាង​ក្រៅ</strong>។ ឧបករណ៍​ទាំង​នេះ​ត្រូវ​បាន​ចែក​ចេញ​ជា​ប្រភេទ​បី​ដូច​ខាង​ក្រោម៖</p>
              <ul className="list-disc pl-6 space-y-1 text-slate-700">
                <li>ការ​ទាញ​យក​ទិន្នន័យ ឬ​បរិបទ</li>
                <li>ការ​អន្តរកម្ម</li>
                <li>ការ​ត្រួតពិនិត្យ</li>
              </ul>
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-indigo-800 mt-8 mb-4">ប្រភេទ​ឧបករណ៍​លម្អិត៖</h3>
          <ul className="list-disc pl-6 space-y-2 text-black">
            <li><strong>ការ​ទាញ​យក​ទិន្នន័យ ឬ​បរិបទ</strong>៖ ដូចជា​ការ​ស្វែងរក​អ៊ីនធឺណែត ឬ​ការ​ទាញ​យក​ព័ត៌មាន​ពី​ឯកសារ។</li>
            <li><strong>ការ​អន្តរកម្ម</strong>៖ ដូចជា​ការ​ផ្ញើ​អ៊ីមែល កែប្រែ​មូលដ្ឋាន​ទិន្នន័យ ឬ​បង្កើត​ព្រឹត្តិការណ៍​ប្រចាំ​ប្រតិទិន។</li>
            <li><strong>ការ​ត្រួតពិនិត្យ</strong>៖ ការ​ហៅ​ភ្នាក់ងារ​ផ្សេងទៀត ការ​ចាប់ផ្តើម​ដំណើរការ ឬ​ការ​ភ្ជាប់​សកម្មភាព​ជា​ជួរ។</li>
          </ul>
          <p className="mt-3 text-black">ឧបករណ៍​អាច​រួមបញ្ចូល​សេវាកម្ម​ទូទៅ (Gmail, Google Sheets, Slack) ឬ​ពិសេស (API របស់ NASA, ឧបករណ៍​ដោះស្រាយ​គណិតវិទ្យា)។</p>
        </>
      )
    },
    {
      id: 3,
      title: "ប្រភេទ​នៃ​ប្រព័ន្ធ​ភ្នាក់ងារ AI",
      icon: "fas fa-network-wired",
      content: (
        <ul className="list-disc pl-6 space-y-3 text-black">
          <li><strong>ប្រព័ន្ធ​ភ្នាក់ងារ​តែ​មួយ</strong>៖ នេះ​គឺ​ជា​ចំណុច​ចាប់ផ្តើម​ដ៏​ល្អ​បំផុត និង​ជា​អ្វី​ដែល​អ្នក​ត្រូវការ​ជាទូទៅ។</li>
          <li><strong>ប្រព័ន្ធ​ភ្នាក់ងារ​ច្រើន</strong>៖ ការ​ដំឡើង​ស្មុគស្មាញ​ជាង ដែល​ភ្នាក់ងារ​មួយ​មាន​មុខងារ​ជា​ប្រធាន ដោយ​ផ្តល់​ភារកិច្ច​ឱ្យ​ភ្នាក់ងារ​ពិសេស​ផ្សេងទៀត (ឧទាហរណ៍៖ មួយ​សម្រាប់​ការ​ស្រាវជ្រាវ មួយ​សម្រាប់​ការ​លក់ និង​មួយ​សម្រាប់​ការ​គាំទ្រ​អតិថិជន)។ វា​មាន​ភាព​ស្រដៀង​គ្នា​នឹង​របៀប​ដែល​មនុស្ស​បង្កើត​ស្ថាប័ន។</li>
        </ul>
      )
    },
    {
      id: 4,
      title: "ការ​កំណត់​វាល​សុវត្ថិភាព",
      icon: "fas fa-shield-alt",
      content: (
        <>
          <p className='text-black'>វាល​សុវត្ថិភាព​មាន​សារ​សំខាន់​ណាស់ ដើម្បី​ការពារ​ភ្នាក់ងារ​របស់​អ្នក ពី <strong>ការ​បង្កើត​មិន​ត្រឹមត្រូវ ការ​អន្តរកម្ម​ដោយ​គ្មាន​ដែន​កំណត់ ឬ​ការ​សម្រេច​ចិត្ត​មិន​ល្អ</strong>។ សម្រាប់​កម្មវិធី​ធុរកិច្ច វាល​សុវត្ថិភាព​មាន​សារ​សំខាន់​ណាស់ ដើម្បី​ធានា​នូវ​សុវត្ថិភាព និង​បទពិសោធន៍​របស់​អ្នក​ប្រើប្រាស់ ដោយ​ការពារ​សកម្មភាព​ដូចជា​ការ​សង​ប្រាក់​ដោយ​គ្មាន​ការ​អនុញ្ញាត។</p>
          
          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-4">កត្តា​សំខាន់​នៃ​វាល​សុវត្ថិភាព៖</h3>
          <div className="flex flex-wrap gap-2 my-4">
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">ការពារ​ការ​បង្កើត​មិន​ត្រឹមត្រូវ</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">ការ​ជៀសវាង​ការ​អន្តរកម្ម​ដោយ​គ្មាន​ដែន​កំណត់</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">ធានា​នូវ​សុវត្ថិភាព</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">ការ​រក្សា​នូវ​បទពិសោធន៍​របស់​អ្នក​ប្រើប្រាស់</div>
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">ការ​ពារ​សកម្មភាព​ដែល​គ្មាន​ការ​អនុញ្ញាត</div>
          </div>
          
          <p className='text-black'>ដំណើរការ​នៃ​ការ​កំណត់​វាល​សុវត្ថិភាព រួមបញ្ចូល​ការ​ស្តាយ​គ្រោះ​ថ្នាក់ និង​ករណី​ពិសេស បន្ទាប់​មក​ធ្វើ​ការ​លៃតម្រូវ​សុវត្ថិភាព និង​បទពិសោធន៍​របស់​អ្នក​ប្រើប្រាស់ និង​កែ​សម្រួល​វាល​សុវត្ថិភាព​តាម​ពេលវេលា។</p>
        </>
      )
    },
    {
      id: 5,
      title: "ការ​យល់​ដឹង​អំពី​គោល​បំណង​បច្ចេកទេស",
      icon: "fas fa-code",
      content: (
        <>
          <p className='text-black'>សូម្បី​ជា​អ្នក​ដែល​មិន​មាន​បទពិសោធន៍​ក្នុង​ការ​សរសេរ​កូដ ក៏​ការ​យល់​ដឹង​អំពី​ពាក្យ​គន្លឹះ​ទាំង​នេះ ក៏​មាន​សារ​សំខាន់​ណាស់​សម្រាប់​ការ​បង្កើត​ភ្នាក់ងារ។</p>
          
          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">API (Application Programming Interface)</h3>
          <p className='text-black'>នេះ​គឺ <strong>វិធី​ដែល​ប្រព័ន្ធ​កម្មវិធី​ផ្សេង​គ្នា​ទំនាក់ទំនង​ជាមួយ​គ្នា</strong> និង​ចែក​រំលែក​ព័ត៌មាន ឬ​សកម្មភាព។ គិត​ថា​វា​ដូចជា​ម៉ាស៊ីន​លក់​ស្វ័យប្រវត្តិ៖ អ្នក​ចុច​ប៊ូតុង (ធ្វើ​ការ​ស្នើសុំ) ហើយ​វា​ផ្តល់​អ្វី​មួយ​ដល់​អ្នក (ការ​ឆ្លើយតប)។</p>
          
          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">HTTP Request (Hypertext Transfer Protocol Request)</h3>
          <p className='text-black'>នេះ​គឺ <strong>សកម្មភាព​ដែល​ពិត​ប្រាកដ​នៃ​ការ​ចុច​ប៊ូតុង</strong> លើ​ម៉ាស៊ីន​លក់​ស្វ័យប្រវត្តិ API។ API កំណត់​ពី​ការ​ស្នើសុំ​ណា​ដែល​អាច​ធ្វើ​បាន ហើយ​ការ​ស្នើសុំ HTTP គឺ​ជា​ការ​ផ្ញើ​ការ​ស្នើសុំ​ជាក់លាក់​ដោយ​ប្រើ​ជម្រើស​ណា​មួយ។</p>

          <ul className="list-disc pl-6 space-y-2 my-4 text-black">
            <li><strong>ការ​ស្នើសុំ GET</strong>៖ ទាញ​យក​ព័ត៌មាន (ឧទាហរណ៍៖ ពិនិត្យ​អាកាសធាតុ ផ្ទុក​វីដេអូ YouTube)</li>
            <li><strong>ការ​ស្នើសុំ POST</strong>៖ ផ្ញើ​ព័ត៌មាន (ឧទាហរណ៍៖ ដាក់​ស្នើ​ទម្រង់ ផ្ញើ​សំណើ​ទៅ ChatGPT)</li>
          </ul>
          
          <h3 className="text-lg font-semibold text-indigo-800 mt-6 mb-3">មុខងារ</h3>
          <p className='text-black'>នេះ​គឺ​ជា <strong>សកម្មភាព​ជាក់លាក់​ដែល​អាច​ប្រើ​បាន​តាម​រយៈ API</strong> ដូចជា "ទាញ​យក​អាកាសធាតុ" ឬ "បង្កើត​ព្រឹត្តិការណ៍"។ វា​គឺ​ជា​អ្វី​ដែល​ភ្នាក់ងារ​របស់​អ្នក​ហៅ​នៅ​ពេល​វា​ផ្ញើ​សំណើ។</p>
        </>
      )
    },
    {
      id: 6,
      title: "កម្មវិធី​ដែល​បាន​អនុវត្ត​នៅ​ក្នុង​ពិភពលោក",
      icon: "fas fa-lightbulb",
      content: (
        <>
          <p>ភ្នាក់ងារ AI មិន​មែន​ជា​អនាគត ប៉ុន្តែ​វា​គឺ​ជា​ឧបករណ៍​ដែល​អ្នក​អាច​បង្កើត​បាន​ឥឡូវ​នេះ។ ឧទាហរណ៍​រួមបញ្ចូល៖</p>
          
          <ul className="list-disc pl-6 space-y-2 mt-4 text-black">
            <li>ភ្នាក់ងារ AI ដែល​អាន​អ៊ីមែល និង​សង្ខេប​ភារកិច្ច។</li>
            <li>កម្មវិធី​គ្រប់គ្រង​បណ្តាញសង្គម ដែល​បង្កើត និង​ផ្សព្វផ្សាយ​មាតិកា។</li>
            <li>ភ្នាក់ងារ​គាំទ្រ​អតិថិជន ដែល​ពិនិត្យ​មូលដ្ឋាន​ចំនេះដឹង និង​ឆ្លើយតប​នឹង​សំណួរ។</li>
            <li>ភ្នាក់ងារ​ស្រាវជ្រាវ ដែល​ទាញ​យក​ទិន្នន័យ​ពេលវេលា​ជាក់លាក់ និង​បម្លែង​វា​ទៅ​ជា​សេចក្តី​ស៊ីជឿ។</li>
            <li>កម្មវិធី​ផែនការ​ដំណើរ ដែល​ពិនិត្យ​តម្លៃ អាកាសធាតុ និង​ណែនាំ​ការ​វេស។</li>
          </ul>
        </>
      )
    },
    {
      id: 7,
      title: "ការ​បង្កើត​ភ្នាក់ងារ AI ជំហាន​មួយ​ៗ",
      icon: "fas fa-project-diagram",
      content: (
        <>
          <p className='text-black'>វីដេអូ​នេះ​បង្ហាញ​ពី​ការ​បង្កើត​ភ្នាក់ងារ ដោយ​ប្រើ N8N ដែល​ជា​ឧបករណ៍​មាន​ចំណុច​សម្បទាន់​ដែល​អាច​ប្រើ​បាន​ដោយ​គ្មាន​ការ​សរសេរ​កូដ។</p>
          
          <div className="space-y-8 mt-6">
            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">ការ​ចាប់ផ្តើម​ជាមួយ N8N</h3>
              <ol className="list-decimal pl-6 space-y-2 text-black">
                <li><strong>ជ្រើស​រើស​វេទិកា</strong>៖ N8N ត្រូវ​បាន​ណែនាំ​សម្រាប់​ចំណុច​សម្បទាន់​ដែល​អាច​ប្រើ​បាន តម្លៃ​ថោក និង​ជម្រើស​សាកល្បង​ដោយ​ឥត​គិត​ថ្លៃ/ប្រភព​បើក។</li>
                <li><strong>ចាប់ផ្តើម​គម្រោង/ដំណើរការ​ថ្មី</strong>៖ នៅ​ក្នុង N8N នេះ​គឺ​ដូចជា​ការ​បង្កើត​ថត​ថ្មី សម្រាប់​ការ​រៀបចំ​ដំណើរការ​របស់​អ្នក។ ចុច "ចាប់ផ្តើម​ពី​ដំបូង"។</li>
                <li><strong>បន្ថែម​ថ្នាំង​ចាប់ផ្តើម</strong>៖ នេះ​គឺ​កំណត់​ពេលវេលា​ដែល​ដំណើរការ​ភ្នាក់ងារ​របស់​អ្នក​ចាប់ផ្តើម។
                  <ul className="list-disc pl-6 mt-2 space-y-1 text-black">
                    <li>សម្រាប់​ភ្នាក់ងារ​ដែល​ដំណើរការ​ប្រចាំ​ថ្ងៃ ជ្រើស​រើស "នៅ​ពេល​កំណត់" និង​កំណត់​ពេលវេលា​ដែល​ចង់​បាន (ឧទាហរណ៍៖ 5 ម៉ោង​ព្រឹក)។</li>
                    <li>សម្រាប់​ភ្នាក់ងារ​អន្តរកម្ម អ្នក​អាច​ប្រើ "នៅ​ពេល​មាន​សារ​ជជែក" ដើម្បី​ជជែក​ដោយ​ផ្ទាល់​ជាមួយ​វា។</li>
                  </ul>
                </li>
                <li><strong>បន្ថែម​ថ្នាំង​ភ្នាក់ងារ AI</strong>៖ នេះ​គឺ​ជា​ថ្នាំង​កណ្តាល ដែល​ខួរក្បាល អង្គចងចាំ និង​ឧបករណ៍​របស់​ភ្នាក់ងារ​របស់​អ្នក​ត្រូវ​បាន​កំណត់។ អូស​និង​ទម្លាក់​វា​លើ​បន្ទះ និង​ភ្ជាប់​វា​ជាមួយ​ថ្នាំង​ចាប់ផ្តើម។</li>
              </ol>
            </div>
            
            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">ការ​កំណត់​ធាតុ​សម្បទាន់​នៃ​ភ្នាក់ងារ</h3>
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">ការ​ភ្ជាប់​ខួរក្បាល (LLM)</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>នៅ​ក្នុង​ការ​កំណត់​ថ្នាំង​ភ្នាក់ងារ AI ទៅ​កាន់ "ម៉ូដែល​ជជែក" និង​ចុច​នៅ​លើ​រូប​សញ្ញា​បូក។</li>
                <li>ជ្រើស​រើស LLM ដែល​អ្នក​ចង់​បាន (ឧទាហរណ៍៖ OpenAI, Claude, Google Gemini)។</li>
                <li>បង្កើត​លិខិត​សម្គាល់​ថ្មី៖ សម្រាប់ OpenAI អ្នក​ត្រូវ​ទៅ <code className="bg-slate-100 px-1 rounded">platform.openai.com/settings</code> បង្កើត​លិខិត​សម្គាល់ API ថ្មី ចម្លង និង​បិទ​វា​ក្នុង N8N។</li>
                <li>បញ្ចាំ​គណនី៖ ប្រសិនបើ​នេះ​គឺ​ជា​ពេលវេលា​ដំបូង​របស់​អ្នក ជាមួយ API របស់ OpenAI អ្នក​ត្រូវ​បន្ថែម​ឥណទាន​ទៅ​ផ្នែក​វិក័យប័ត្រ។</li>
                <li>ជ្រើស​រើស​ម៉ូដែល៖ GPT-4 Mini គឺ​ជា​ជម្រើស​ល្អ​សម្រាប់​ការ​បង្កើត​ជាច្រើន។</li>
              </ul>
              
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">កំណត់​អង្គចងចាំ</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>ទៅ​កាន់ "អង្គចងចាំ" នៅ​ក្នុង​ថ្នាំង​ភ្នាក់ងារ AI និង​ចុច​នៅ​លើ​រូប​សញ្ញា​បូក។</li>
                <li>ជ្រើស​រើស​ជម្រើស​អង្គចងចាំ៖ "អង្គចងចាំ​ធម្មតា" គឺ​ល្អ​សម្រាប់​បរិបទ​បណ្តោះអាសន្ន​ក្នុង​ការ​ដំណើរការ​តែ​មួយ។</li>
                <li>កំណត់​ប្រវែង​បង្អួច​បរិបទ៖ លេខ​នេះ (ឧទាហរណ៍៖ 5) កំណត់​ចំនួន​សារ ឬ​ការ​អន្តរកម្ម​មុន​ដែល​ភ្នាក់ងារ​ចងចាំ។</li>
              </ul>
              
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">បន្ថែម​ឧបករណ៍</h4>
              <p className="mb-2 text-black">ឧបករណ៍​និមួយៗ គឺ​ជា​ថ្នាំង​រង​ដែល​ភ្ជាប់​ជាមួយ​ថ្នាំង​ភ្នាក់ងារ AI។</p>
              <h5 className="font-medium text-slate-700 mb-2">ការ​រួមបញ្ចូល​ដែល​បាន​បង្កើត​ជាមុន</h5>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>ចុច​នៅ​លើ​រូប​សញ្ញា​បូក ដើម្បី​មើល​បញ្ជី​នៃ​ការ​រួមបញ្ចូល​ដែល​បាន​បង្កើត​ជាមុន (Google, Microsoft, Slack, Reddit, Notion ។ល។)។</li>
                <li>ភ្ជាប់​ប្រតិទិន Google៖ ស្វែងរក "ប្រតិទិន Google" ជ្រើស​រើស និង​ចុច "ចុះឈ្មោះ​ដោយ​ប្រើ Google"។ ជ្រើស​រើស​គណនី​របស់​អ្នក និង​អនុញ្ញាត។ ធានា​ថា​វា​ត្រូវ​បាន​កំណត់​ទៅ​ប្រតិទិន​ដែល​ត្រឹមត្រូវ។</li>
                <li>ភ្ជាប់ OpenWeatherMap៖ ស្វែងរក "អាកាសធាតុ" ជ្រើស​រើស "OpenWeatherMap"។ នេះ​ត្រូវការ​លិខិត​សម្គាល់ API ដូចជា OpenAI។ បង្កើត​គណនី​នៅ <code className="bg-slate-100 px-1 rounded">openweather.org</code> រក​លិខិត​សម្គាល់ API របស់​អ្នក បង្កើត​ថ្មី ចម្លង និង​បិទ​វា​ក្នុង N8N។ អ្នក​ក៏​អាច​លៃតម្រូវ​ឯកតា (ឧទាហរណ៍៖ ហ្វារិនហៃ) និង​បញ្ចូល​ទីក្រុង​របស់​អ្នក។</li>
                <li>ភ្ជាប់ Google Sheets៖ ជ្រើស​រើស ចុះឈ្មោះ​ដោយ​ប្រើ Google និង​អនុញ្ញាត។ បញ្ជាក់​ឈ្មោះ​ឯកសារ និង​ឈ្មោះ​សន្លឹក (ឧទាហរណ៍៖ ឯកសារ "trails" សន្លឹក "runs")។</li>
                <li>ភ្ជាប់ Gmail៖ ចុះឈ្មោះ​ដោយ​ប្រើ Google និង​អនុញ្ញាត។ នៅ​ក្នុង​ការ​កំណត់​ថ្នាំង អ្នក​អាច​បញ្ជាក់​អ្នក​ទទួល (ឧទាហរណ៍៖ ខ្លួន​ឯង)។ សម្រាប់​ប្រធានបត្រ និង​សារ ជ្រើស​រើស "អនុញ្ញាត​ឱ្យ​ម៉ូដែល​កំណត់​ប៉ារ៉ាម៉ែត្រ​នេះ" ដើម្បី​អនុញ្ញាត​ឱ្យ LLM បង្កើត​មាតិកា​ដែល​បាន​លៃតម្រូវ។</li>
              </ul>
              
              <h5 className="font-medium text-slate-700 mt-4 mb-2">ឧបករណ៍​ផ្ទាល់ខ្លួន (ការ​ស្នើសុំ HTTP)</h5>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>ប្រសិនបើ​សេវាកម្ម​មិន​បាន​បង្កើត​ជាមុន អ្នក​អាច​ភ្ជាប់​វា​ដោយ​ផ្ទាល់​ដោយ​ប្រើ​ថ្នាំង​ស្នើសុំ HTTP។</li>
                <li>បន្ថែម​ថ្នាំង​ស្នើសុំ HTTP៖ ស្វែងរក "ការ​ស្នើសុំ HTTP" និង​បន្ថែម។ វា​ត្រូវ​បាន​កំណត់​ជា​ការ​ស្នើសុំ "get" ដោយ​ផ្ទះ​តែ​មួយ។</li>
                <li>ទទួល​បាន URL API៖ ទស្សនា​គេហទំព័រ​របស់​សេវាកម្ម (ឧទាហរណ៍៖ airnow.gov) ស្វែងរក​តំណ​អ្នក​អភិវឌ្ឍន៍/API បង្កើត​គណនី ទទួល​លិខិត​សម្គាល់ API និង​ប្រើ​ឧបករណ៍​សំណួរ​របស់​ពួកគេ ដើម្បី​បង្កើត URL API ពេញលេញ។</li>
                <li>បិទ URL៖ បិទ URL ដែល​បាន​បង្កើត​ក្នុង​ថ្នាំង​ស្នើសុំ HTTP។</li>
                <li>លៃតម្រូវ​ការ​ឆ្លើយតប (ជម្រើស ប៉ុន្តែ​បាន​ណែនាំ)៖ ធីក​ប្រអប់ "លៃតម្រូវ​ការ​ឆ្លើយតប" ដើម្បី​ប្រាប់ N8N ឱ្យ​ញែក​ទិន្នន័យ JSON ដោយ​ស្វ័យប្រវត្តិ ទៅ​ជា​ធាតុ​ដែល LLM អាច​ប្រើ​បាន​យ៉ាង​ងាយស្រួល។</li>
              </ul>
            </div>
            
            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">ការ​សរសេរ​សំណើ​របស់​ភ្នាក់ងារ</h3>
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">គោល​បំណង​នៃ​សំណើ</h4>
              <p className="mb-3 text-black">នេះ​មាន​សារ​សំខាន់​ណាស់៖ វា​ប្រាប់​ភ្នាក់ងារ <strong>ថា​វា​ជា​អ្វី ការងារ​របស់​វា​គឺ​អ្វី ព័ត៌មាន​ដែល​វា​មាន​សិទ្ធិ​ចូល​ដំណើរការ និង​វិធីសាស្ត្រ​ដែល​វា​ត្រូវ​ធ្វើ</strong>។</p>
              
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">ធាតុ​សំខាន់​ដែល​ត្រូវ​រួមបញ្ចូល</h4>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li><strong>តួនាទី</strong>៖ តើ​វា​ជា​ជំនួយការ​ប្រភេទ​អ្វី (ឧទាហរណ៍៖ ជំនួយការ​ផ្ទាល់ខ្លួន ភ្នាក់ងារ​គាំទ្រ​អតិថិជន)</li>
                <li><strong>ភារកិច្ច</strong>៖ តើ​វា​កំពុង​ព្យាយាម​ធ្វើ​អ្វី (ឧទាហរណ៍៖ ណែនាំ​ការ​រត់​លើ​ផ្លូវ)</li>
                <li><strong>ការ​បញ្ចូល</strong>៖ តើ​វា​មាន​សិទ្ធិ​ចូល​ដំណើរការ​ទិន្នន័យ​អ្វី (ឧទាហរណ៍៖ ប្រតិទិន ទិន្នន័យ​អាកាសធាតុ បញ្ជី​ផ្លូវ)</li>
                <li><strong>ឧបករណ៍</strong>៖ សកម្មភាព​ណា​ដែល​វា​អាច​ធ្វើ​បាន (ឧទាហរណ៍៖ ពិនិត្យ​ប្រតិទិន ទទួល​អាកាសធាតុ អាន Google Sheet ផ្ញើ​អ៊ីមែល)</li>
                <li><strong>កំហាត់</strong>៖ តើ​វិធីសាស្ត្រ​ណា​ដែល​វា​ត្រូវ​អនុវត្ត (ឧទាហរណ៍៖ ណែនាំ​តែ​ការ​រត់​ដែល​មាន​លក្ខខណ្ឌ បម្រុង​ពេល​សម្រាប់​ការ​ត្រៀម​ខ្លួន)</li>
                <li><strong>លទ្ធផល</strong>៖ តើ​លទ្ធផល​ចុងក្រោយ​គួរ​មាន​រូបរាង​ដូចម្តេច (ឧទាហរណ៍៖ អ៊ីមែល​ដែល​មាន​ការ​ណែនាំ​ផ្លូវ)</li>
              </ul>
              
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">បង្កើត​សំណើ</h4>
              <p className="mb-3 text-black">វិធីសាស្ត្រ​ងាយស្រួល​បំផុត គឺ <strong>សួរ ChatGPT</strong> ដើម្បី​សរសេរ​សំណើ​ដែល​បាន​រៀបចំ ដោយ​ផ្អែក​លើ​គោលបំណង​របស់​ភ្នាក់ងារ​របស់​អ្នក និង​ធាតុ​ខាង​លើ។</p>
              
              <h4 className="font-semibold text-slate-800 mt-4 mb-2">រួមបញ្ចូល​សំណើ</h4>
              <p className='text-black'>ត្រឡប់​ទៅ​ថ្នាំង​ភ្នាក់ងារ AI នៅ​ក្នុង N8N ផ្លាស់ប្តូរ​ប្រភព​សំណើ​ទៅ "កំណត់​ខាង​ក្រោម" និង​បិទ​សំណើ​ដែល​បាន​បង្កើត​ក្នុង​ប្រអប់។</p>
            </div>
            
            <div className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">ការ​សាកល្បង និង​កែ​សម្រួល​ភ្នាក់ងារ​របស់​អ្នក</h3>
              <ol className="list-decimal pl-6 space-y-2 text-black">
                <li><strong>សាកល្បង​ដំណើរការ</strong>៖ ចុច "សាកល្បង​ដំណើរការ" នៅ​ក្នុង N8N ដើម្បី​មើល​ថា​តើ​វា​ដំណើរការ​ឬ​អត់។</li>
                <li><strong>ដោះស្រាយ​បញ្ហា</strong>៖
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>ថត​រូប​បញ្ហា និង <strong>សួរ ChatGPT ពី​វិធី​ដោះស្រាយ</strong>។ ChatGPT អាច​ផ្តល់​ការណែនាំ​ជំហាន​មួយ​ៗ និង​អត្ថបទ​ដែល​ត្រឹមត្រូវ​ដើម្បី​ផ្លាស់ប្តូរ។</li>
                    <li>ពិនិត្យ​ទ្រង់ទ្រាយ API៖ ឧទាហរណ៍ ប្រសិនបើ​ឈ្មោះ​ទីក្រុង​មិន​ត្រឹមត្រូវ ពិនិត្យ​ទ្រង់ទ្រាយ​ដែល​បាន​ទាមទារ​នៅ​លើ​ឯកសារ​ណែនាំ​របស់ API។</li>
                  </ul>
                </li>
                <li><strong>ផ្ទៀងផ្ទាត់​លទ្ធផល</strong>៖ បន្ទាប់​ពី​ដំណើរការ​ដោយ​ជោគជ័យ ពិនិត្យ​លទ្ធផល​ដែល​បាន​បំណង​ (ឧទាហរណ៍៖ ប្រអប់​អ៊ីមែល​របស់​អ្នក)។</li>
                <li><strong>កែ​សម្រួល</strong>៖ អ្នក​អាច​លៃតម្រូវ​សំណើ​ដើម្បី​លៃតម្រូវ​ទ្រង់ទ្រាយ ឬ​ព័ត៌មាន​លម្អិត​ជាក់លាក់​នៅ​ក្នុង​លទ្ធផល។</li>
                <li><strong>អន្តរកម្ម​ជាមួយ​ភ្នាក់ងារ (ជម្រើស)</strong>៖ ប្រសិនបើ​អ្នក​បាន​កំណត់​ថ្នាំង​ជជែក អ្នក​អាច​ជជែក​ដោយ​ផ្ទាល់​ជាមួយ​ភ្នាក់ងារ​របស់​អ្នក ដើម្បី​សាកល្បង​ការ​សិក្សា និង​ការ​ប្រើប្រាស់​ឧបករណ៍​របស់​វា។</li>
              </ol>
            </div>
          </div>
        </>
      )
    },
    {
      id: 8,
      title: "ការ​បញ្ចប់៖ ផល​ប្រយោជន៍ និង​ជំហាន​បន្ទាប់",
      icon: "fas fa-flag-checkered",
      content: (
        <>
          <p className='text-black'>ការ​បង្កើត​ភ្នាក់ងារ AI សូម្បីជា​ជំនួយការ​ផ្ទាល់ខ្លួន​ធម្មតា ក៏​អាច <strong>សន្សំ​ពេលវេលា​យ៉ាង​ច្រើន</strong>។ នៅ​ពេល​ដែល​មាន​ស្ថេរភាព អ្នក​អាច​បង្កើត​ភ្នាក់ងារ​ស្មុគស្មាញ​ជាង សម្រាប់​ការងារ ឬ​ធុរកិច្ច ដែល​មាន​ឥទ្ធិពល​លើ​ផ្នែក​ដូចជា​ការ​ស្រាវជ្រាវ ការ​គាំទ្រ​អតិថិជន ការ​លក់ និង​ការ​ដំណើរការ​ហិរញ្ញវត្ថុ​ដោយ​ស្វ័យប្រវត្តិ។</p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6 rounded-r-lg">
            <h4 className="text-yellow-800 font-semibold mb-3">ចំណុច​សំខាន់៖</h4>
            <ul className="list-disc pl-6 space-y-2 text-yellow-800">
              <li>ត្រូវ​ចងចាំ​ជានិច្ច ដើម្បី <strong>បង្កើត​អ្វី​ដែល​សាមញ្ញ​បំផុត ដែល​ដំណើរការ</strong></li>
              <li>ប្រសិនបើ​ការ​ដំណើរការ​ស្វ័យប្រវត្តិ​គ្រប់គ្រង ប្រើ​វា​ជំនួស​ឱ្យ​ភ្នាក់ងារ</li>
              <li>ចាប់ផ្តើម​ជាមួយ​ប្រព័ន្ធ​ភ្នាក់ងារ​តែ​មួយ មុន​ពេល​ផ្លាស់ប្តូរ​ទៅ​ប្រព័ន្ធ​ភ្នាក់ងារ​ច្រើន</li>
              <li>អនុវត្ត​វាល​សុវត្ថិភាព​ដើម ដើម្បី​ធានា​នូវ​សុវត្ថិភាព និង​ភាព​អាច​ទុកចិត្ត​បាន</li>
              <li>ធ្វើ​ការ​លៃតម្រូវ និង​កែ​សម្រួល​ដោយ​ផ្អែក​លើ​ការ​ប្រើប្រាស់​នៅ​ក្នុង​ពិភពលោក</li>
            </ul>
          </div>

          <p className='text-black'>ជាមួយ​នឹង​ចំនេះដឹង​ពី​មគ្គូបទេស​នេះ អ្នក​គឺ​រួច​ជាស្រេច ដើម្បី​ចាប់ផ្តើម​បង្កើត​ភ្នាក់ងារ AI របស់​ខ្លួន និង​បើក​ចំហ​ថ្មី​នៃ​ផលិតភាព និង​ការ​ដំណើរការ​ដោយ​ស្វ័យប្រវត្តិ!</p>
        </>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 font-khmer">
      {/* Header */}
      <HeaderKhmer />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Table of Contents */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-indigo-800 mb-6 flex items-center gap-3">
            <i className="fas fa-list"></i>
            តារាង​មាតិកា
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
      <FooterKhmer />
    </div>
  );
};

export default KhmerPage;