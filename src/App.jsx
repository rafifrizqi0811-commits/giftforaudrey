import React, { useEffect, useMemo, useRef, useState } from 'react'

const PASS = '250825'

const heroImages = [
  'https://i.imgur.com/h2NDvPa.jpg',
  'https://i.imgur.com/PecE2QL.jpg',
  'https://i.imgur.com/wjwgEN3.jpg',
  'https://i.imgur.com/xh9pbX2.jpg',
]

const stories = [
  {
    title:'Gym',
    img:'https://i.imgur.com/xh9pbX2.jpg',
    short:'We’d been to the gym before, but this was the first time we came back as more than friends. New feelings, same team, stronger together every time.',
    long:'We had gone to the gym before, but this time felt different—we came back not just as friends. The same place, but everything felt brand new. We pushed each other, laughed in between sets, and I remember thinking: this is the version of us I love, cheering, learning, getting stronger together.'
  },
  {
    title:'Photobooth',
    img:'https://i.imgur.com/YBS4zFK.jpg',
    short:'We were hanging out with friends at a Harry Potter themed café, and there was a photobooth. Our first photos there, small but kind of magical.',
    long:'We were out with friends and stumbled into this Harry Potter themed café. There was a photobooth in the corner—so we squeezed inside and took our first silly photos together. They were small and a little chaotic, but it felt special—like a tiny, printed moment of us.'
  },
  {
    title:'Date Night',
    img:'https://i.imgur.com/PecE2QL.jpg',
    short:'Simple food, long talks, and us—perfect date night.',
    long:'It started with hunting fabric at a workshop, and ended with us at a café called Nerd Lab. The drinks were good, the vibes even better, and we shared our new favorite—coto Makassar. We were just happy. Simple and perfect.'
  },
  {
    title:'First Mall in Jakarta',
    img:'https://i.imgur.com/h2NDvPa.jpg',
    short:'Before we began long distance, we walked around Central Park and played the claw machine. We won a doll and named it MOMO.',
    long:'On our way back from Bandung, the travel dropped us at Central Park. We knew we were about to be long distance, so we decided to wander a bit longer. We got stuck at OH SOME because everything was cute. We played the claw machine—got annoyed, laughed, and finally won a doll. We named it MOMO.'
  },
  {
    title:'Before LDR',
    img:'https://i.imgur.com/wjwgEN3.jpg',
    short:'You took me to the airport. My flight was delayed, so we had more time. We ate together and tried to smile, even though we were both sad.',
    long:'You took me to the airport that day. My flight was in the afternoon, but it got delayed—so we got extra time. We ate together at Soekarno Hatta, talked about little things, and tried to be brave. That photo became our last before LDR. It still makes me feel a lot of things.'
  }
]

const gallery = [
  'https://i.imgur.com/yBSK6Rc.jpg','https://i.imgur.com/XOamrYs.jpg','https://i.imgur.com/Q7NYpLy.jpg',
  'https://i.imgur.com/vsQyZns.jpg','https://i.imgur.com/YbpF040.jpg','https://i.imgur.com/9PLvvWi.jpg',
  'https://i.imgur.com/wOnxeyr.jpg','https://i.imgur.com/oTmEJLL.jpg','https://i.imgur.com/BGwQxCr.jpg',
  'https://i.imgur.com/fzxKjFx.jpg','https://i.imgur.com/YLTe86U.jpg','https://i.imgur.com/chk45ZS.jpg',
  'https://i.imgur.com/PGZVkRU.jpg','https://i.imgur.com/qotKlax.jpg','https://i.imgur.com/PQdXkfW.jpg'
]

const annivMessage = `happyy anniv sayang aku mau ucapin terimakasih buat semua semuanyaa yang uda terjadi selama kita bersama. aku happy sekali bersama kamu. aku harap kita selalu bareng selamanya. walaupun sekarang kita LDR tapi aku yakin kita bisa lewatin semuanya. aku harap kita makin saling mengerti, makin sayang, makin kompak, makin seru, dan saling jaga kepercayaan. itu saja sayang I LOVE YOU SO MUCH!!!`

// Utilities
const useInterval = (fn, delay) => {
  const ref = useRef(fn)
  useEffect(()=>{ ref.current = fn }, [fn])
  useEffect(()=>{
    if (delay == null) return
    const id = setInterval(()=>ref.current(), delay)
    return ()=> clearInterval(id)
  }, [delay])
}

function Dots({count, active, onGo}){
  return <div className="dots">
    {Array.from({length: count}).map((_,i)=>(
      <div key={i} className={'dotNav'+(i===active?' on':'')} onClick={()=>onGo(i)} />
    ))}
  </div>
}

function LockScreen({onUnlock}){
  const [entered,setEntered] = useState('')
  const dots = Array.from({length: PASS.length}).map((_,i)=>(<div key={i} className={'dot'+(i<entered.length?' on':'')} />))
  const add = (n)=>{
    if(entered.length>=PASS.length) return
    const next = entered + n
    setEntered(next)
    if(next.length===PASS.length){
      if(next===PASS){ onUnlock() }
      else setTimeout(()=> setEntered(''), 180)
    }
  }
  return <div className="lock" role="dialog" aria-modal="true">
    <div className="panel">
      <div className="badge" aria-label="Hold to show hint">❤️ 🔑
        <div className="hint">It all started on a special date only we’ll never forget 💗</div>
      </div>
      <h2>Private Page</h2>
      <div className="dotRow">{dots}</div>
      <div className="keypad">
        {[1,2,3,4,5,6,7,8,9,0].map(n=>(
          <button key={n} className="key" onClick={()=>add(String(n))}>{n}</button>
        ))}
      </div>
      <button className="key reset" onClick={()=>setEntered('')}>Reset</button>
    </div>
  </div>
}

function Player({audioRef,visible}){
  const [playing,setPlaying] = useState(false)
  useEffect(()=>{
    const a = audioRef.current
    if(!a) return
    const onPlay = ()=> setPlaying(true)
    return ()=>{}
  },[])
  const toggle=()=>{
    const a = audioRef.current
    if(!a) return
    if(a.paused){ a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
  }
  if(!visible) return null
  return <div className="player"><button id="ppBtn" onClick={toggle}>{playing?'⏸ Pause':'▶ Play'}</button></div>
}

function Hero(){
  const [i,setI] = useState(0)
  useInterval(()=> setI(v=>(v+1)%heroImages.length), 3000)
  return <div className="hero">
    <div className="tagline">
      <div className="hy meta">Since March 2025  Officially since 25/08/2025</div>
      <h1>Rafif Rizqi Ramadhan &<br/>Audreyelle Febyari</h1>
      <p className="hy">A small place to keep our footprints photos stories and all the simple things that make us choose each other day after day.</p>
      <nav className="btns" aria-label="Sections">
        <button className="tab" data-go="1">Our Story</button>
        <button className="tab" data-go="2">Gallery</button>
        <button className="tab" data-go="3">Music</button>
        <button className="tab" data-go="4">Anniversary</button>
      </nav>
    </div>
    <figure className="imgWrap">
      <img src={heroImages[i]} alt="Our photo slideshow (hero)" />
    </figure>
  </div>
}

function OurStory({onOpen}){
  return <>
    <h2 className="secTitle">Our Story</h2>
    <div className="cards">
      {stories.map((s,idx)=>(
        <div key={idx} className="card" onClick={()=>onOpen(s)}>
          <img src={s.img} alt={s.title} />
          <div>
            <h3 style={{margin:0,color:'#8d115e'}}>{s.title}</h3>
            <p className="hy">{s.short}</p>
          </div>
        </div>
      ))}
    </div>
  </>
}

function Gallery(){
  const trackRef = useRef(null)
  const [idx,setIdx] = useState(0)
  const doubled = useMemo(()=> gallery.concat(gallery),[])
  useEffect(()=>{
    const el = trackRef.current
    if(!el) return
    const items = Array.from(el.children)
    items.forEach(n=> n.classList.remove('focus'))
    const center = items[idx % items.length]
    if(center) center.classList.add('focus')
    const rect = center?.getBoundingClientRect()
    const itemW = rect ? rect.width + 22 : 0
    const offset = (window.innerWidth/2)-(itemW/2)-(idx*itemW)
    el.style.transform = `translateX(${offset}px)`
  },[idx])
  useInterval(()=> setIdx(v=>(v+1) % (doubled.length)), 3000)
  return <>
    <h2 className="secTitle">Gallery</h2>
    <div className="gallery">
      <div className="track" ref={trackRef}>
        {doubled.map((u,i)=>(
          <div key={i} className="gItem"><img src={u} alt="gallery"/></div>
        ))}
      </div>
    </div>
  </>
}

function Music(){
  return <>
    <h2 className="secTitle">Music</h2>
    <iframe className="spotify" src="https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify playlist"></iframe>
  </>
}

function Anniversary(){
  const [show,setShow] = useState(false)
  const [timer,setTimer] = useState(null)
  const holdStart = ()=> setTimer(setTimeout(()=> setShow(true),1000))
  const holdEnd = ()=>{ if(timer){ clearTimeout(timer); setTimer(null)}; setShow(false) }
  useEffect(()=>()=> timer && clearTimeout(timer),[timer])
  useEffect(()=>{
    const area = document.getElementById('flowerArea')
    if(!area) return
    let int = null
    if(show){
      int = setInterval(()=>{
        const p = document.createElement('div')
        p.className='petal'; p.textContent='🌸'
        p.style.left = Math.random()*window.innerWidth + 'px'
        p.style.top = '-20px'; p.style.opacity='1'
        area.appendChild(p)
        const duration=5000+Math.random()*4000; const drift=(Math.random()*140-70)
        p.animate([
          { transform:'translate(0,0) rotate(0deg)', opacity:1 },
          { transform:`translate(${drift}px, ${window.innerHeight+100}px) rotate(${240+Math.random()*180}deg)`, opacity:.92 }
        ], { duration, easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=> p.remove()
      },110)
    }
    return ()=>{ if(int) clearInterval(int); [...(area?.children||[])].forEach(n=>n.remove()) }
  },[show])
  return <>
    <h2 className="secTitle">Anniversary</h2>
    <p>Hold the hearts for a second to reveal the message. Release to hide.</p>
    <div className="hearts">
      {Array.from({length:16}).map((_,i)=>(
        <button key={i} onMouseDown={holdStart} onMouseUp={holdEnd} onMouseLeave={holdEnd}
                onTouchStart={holdStart} onTouchEnd={holdEnd}>💗</button>
      ))}
    </div>
    <div className="annivMsg" style={{display: show?'block':'none'}}>
      {annivMessage}
    </div>
    <div id="flowerArea" className="flowerArea" aria-hidden={!show}></div>
  </>
}

export default function App(){
  const [unlocked,setUnlocked] = useState(false)
  const [slide,setSlide] = useState(0)
  const audioRef = useRef(null)
  const [toast,setToast] = useState(false)

  const onUnlock = ()=>{
    setUnlocked(true)
    setTimeout(()=>{
      try{ audioRef.current?.play() }catch(e){}
    }, 10)
  }

  const go = (i)=> setSlide(Math.max(0, Math.min(4, i)))

  useEffect(()=>{
    const links = document.querySelectorAll('.btns .tab')
    links.forEach(btn=>{
      const to = Number(btn.getAttribute('data-go'))
      btn.onclick = ()=> go(to)
    })
  },[])

  // alooo cantikk egg (only slide 0)
  useEffect(()=>{
    const alo = document.getElementById('alo')
    const toastEl = document.getElementById('toast')
    if(!alo || !toastEl) return
    const show=()=> setToast(true)
    const hide=()=> setToast(false)
    alo.style.display = slide===0 ? 'block' : 'none'
    alo.addEventListener('mousedown',show)
    alo.addEventListener('mouseup',hide)
    alo.addEventListener('mouseleave',hide)
    alo.addEventListener('touchstart',show,{passive:true})
    alo.addEventListener('touchend',hide)
    return ()=>{
      alo.removeEventListener('mousedown',show)
      alo.removeEventListener('mouseup',hide)
      alo.removeEventListener('mouseleave',hide)
      alo.removeEventListener('touchstart',show)
      alo.removeEventListener('touchend',hide)
    }
  },[slide])

  useEffect(()=>{
    const slides = document.getElementById('slides')
    slides.style.transform = `translateX(-${slide*100}vw)`
  },[slide])

  // Our Story modal
  const [modal,setModal] = useState(null) // {title,img,long}
  const openModal = (s)=> setModal(s)
  const closeModal = ()=> setModal(null)

  return <>
    <audio id="bgm" ref={audioRef} src="/song.mp3" preload="auto" loop />
    {!unlocked && <LockScreen onUnlock={onUnlock} />}
    <div className={'player'} style={{display: unlocked? 'block':'none'}}>
      <button onClick={()=>{
        const a=audioRef.current; if(!a) return
        if(a.paused){ a.play() } else { a.pause() }
      }}>{audioRef.current && !audioRef.current.paused ? '⏸ Pause' : '▶ Play'}</button>
    </div>

    <div className={'alo'} id="alo" aria-hidden="true" style={{display: slide===0?'block':'none'}}>
      <div className="bubble">alooo cantikk</div>
    </div>
    <div className="toast" id="toast" style={{display: toast?'block':'none'}}>ILOVEYOUU CANTIKK</div>

    <div className={'app '+(unlocked?'ready':'')} hidden={!unlocked}>
      <div className="wrap">
        <div className="slides" id="slides">
          {/* Slide 0: Home */}
          <section className="slide" id="s0">
            <Hero />
            <Dots count={5} active={0} onGo={go} />
          </section>

          {/* Slide 1: Our Story */}
          <section className="slide" id="s1">
            <OurStory onOpen={openModal} />
            <Dots count={5} active={1} onGo={go} />
          </section>

          {/* Slide 2: Gallery */}
          <section className="slide" id="s2">
            <Gallery />
            <Dots count={5} active={2} onGo={go} />
          </section>

          {/* Slide 3: Music */}
          <section className="slide" id="s3">
            <Music />
            <Dots count={5} active={3} onGo={go} />
          </section>

          {/* Slide 4: Anniversary */}
          <section className="slide" id="s4">
            <Anniversary />
            <Dots count={5} active={4} onGo={go} />
          </section>
        </div>
      </div>
      <footer className="footer">Made with ❤ by Rafif Rizqi Ramadhan for Audreyelle Febyari</footer>
    </div>

    {/* Modal Our Story */}
    <div className="modal" style={{display: modal? 'flex':'none'}} onClick={(e)=> e.target.classList.contains('modal') && closeModal()}>
      <div className="box">
        <img src={modal?.img} alt={modal?.title||'story'} />
        <h3 style={{margin:0,color:'#8c0d5a'}}>{modal?.title}</h3>
        <p className="hy">{modal?.long}</p>
        <div style={{textAlign:'right'}}><button className="tab" onClick={closeModal}>Close</button></div>
      </div>
    </div>

    {/* Slide navigation buttons (for accessibility) */}
    <nav className="btns sr-only">
      <button className="tab" onClick={()=>go(1)}>Our Story</button>
      <button className="tab" onClick={()=>go(2)}>Gallery</button>
      <button className="tab" onClick={()=>go(3)}>Music</button>
      <button className="tab" onClick={()=>go(4)}>Anniversary</button>
    </nav>
  </>
}
