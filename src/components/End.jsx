import React from 'react'

const End = () => {
  return (<>
    <div className="container-fluid my-5 border-top border-3 border-success" id='werd'>
      <section id="werd" className="bg-white rounded shadow p-4 text-center">
        <h4 className="mb-3" style={{fontWeight:700, color:'#3e2723' , fontFamily:'El Messiri, sans-serif'}}>الورد اليومي و الأذكار</h4>
        <p className="mb-4" style={{fontSize:'1.1rem', color:'#795548', fontFamily:'El Messiri, sans-serif'}}>
          اجعل لنفسك وردًا يوميًا من القرآن والأذكار، وابدأ يومك بالذكر والدعاء ليطمئن قلبك ويبارك الله في وقتك.
        </p>
        <div className="row justify-content-center">
          <div className="col-md-5 mb-3">
            <div className="border rounded p-3 bg-light" style={{fontFamily:'El Messiri, sans-serif'}}>
              <h5 className="mb-2" style={{color:'#388e3c'}}>أذكار الصباح</h5>
              <ul className="text-end" style={{fontSize:'1rem', color:'#333', listStyle:'none', padding:0}}>
                <li>اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور</li>
                <li>رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا ورسولًا</li>
                <li>أصبحنا وأصبح الملك لله والحمد لله</li>
              </ul>
            </div>
          </div>
          <div className="col-md-5 mb-3">
            <div className="border rounded p-3 bg-light" style={{fontFamily:'El Messiri, sans-serif'}}>
              <h5 className="mb-2" style={{color:'#1976d2' }}>أذكار المساء</h5>
              <ul className="text-end" style={{fontSize:'1rem', color:'#333', listStyle:'none', padding:0}}>
                <li>اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير</li>
                <li>اللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت</li>
                <li>أمسينا وأمسى الملك لله والحمد لله</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <span className="badge bg-success p-2 px-3" style={{fontSize:'1rem',fontFamily:'El Messiri, sans-serif'}}>لا تنسَ قراءة وردك اليومي من القرآن الكريم</span>
        </div>
      </section>
    </div>


      
      <footer className="bg-dark text-white py-4 mt-5" id='developer'>
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
          
          <div className="mb-3 mb-md-0 d-flex align-items-center">
            <img
              src="/src/assets/foto.jpg"
              alt="صورة المطور"
              style={{
                width: "70px",
                height: "70px",
                objectFit: "cover",
                borderRadius: "50%",
                border: "3px solid #fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                marginLeft: "15px"
              }}
            />
            <div>
              <div style={{fontWeight:700, fontSize:"1.1rem", fontFamily:"El Messiri, sans-serif"}}>Mostafa Genedy </div>
              <div style={{fontSize:"0.95rem", color:"#ccc"}}>مطور واجهات ويب | Frontend Developer</div>
            </div>
          </div>
          
          <div>
            <a href="mailto:mostafaelnoweshe@gmail.com" className="mx-2" title="Email">
              <i className="bi bi-envelope-fill" style={{fontSize:"1.7rem", color:"#f7c873"}}></i>
            </a>
            <a href="https://www.instagram.com/soy_sheryo/" target="_blank" rel="noopener noreferrer" className="mx-2" title="Instagram">
              <i className="bi bi-instagram" style={{fontSize:"1.7rem", color:"#e1306c"}}></i>
            </a>
            <a href="https://www.facebook.com/MG.SHEYO" target="_blank" rel="noopener noreferrer" className="mx-2" title="Facebook">
              <i className="bi bi-facebook" style={{fontSize:"1.7rem", color:"#1877f3"}}></i>
            </a>
            <a href="https://wa.me/01143897959" target="_blank" rel="noopener noreferrer" className="mx-2" title="WhatsApp">
              <i className="bi bi-whatsapp" style={{fontSize:"1.7rem", color:"#25d366"}}></i>
            </a>
          </div>
        </div>
      </footer>
    
    
    </>
  )
}

export default End