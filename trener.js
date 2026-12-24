/* Тренажёр мозга · Институт потенциала человека. Один файл: оформление, экраны, ядро и все упражнения */
(function(){var H=["https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Unbounded:wght@500&display=swap"];H.forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l)});
var s=document.createElement('style');s.textContent="\n\n*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;min-width:0}\n:root{color-scheme:light;--orange:#E8642C;--pdark:#C4521F;--black:#111;--white:#fff;--muted:#6f7180;--glass:rgba(255,255,255,.55);--brown:#3b1810;--ok:#1f9d55;--err:#d93a2b;--line:rgba(17,17,17,.14);--sh:0 2px 14px rgba(40,30,60,.08),0 1px 2px rgba(40,30,60,.05)}\nbody{font-family:Manrope,system-ui,sans-serif;color:var(--black);overflow-x:clip;background:#dfe1ea;min-height:100vh}\nbody::before{content:\"\";position:fixed;inset:0;z-index:-1;transition:opacity .6s;background:radial-gradient(80% 45% at 90% 88%,var(--g1),transparent 70%),radial-gradient(100% 50% at 35% 92%,var(--g2),transparent 70%),radial-gradient(70% 50% at 15% 25%,rgba(255,255,255,.75),rgba(255,255,255,0) 70%),linear-gradient(180deg,var(--b1) 0%,var(--b2) 45%,var(--b3) 100%)}\nbody{--g1:rgba(226,72,48,.85);--g2:rgba(242,160,64,.9);--b1:#d6d9e3;--b2:#e4e5ec;--b3:#e2dfe3}\nbody[data-ex=stroop]{--g1:rgba(214,51,108,.8);--g2:rgba(246,128,140,.85);--b1:#dcd8e4;--b2:#e8e4ec;--b3:#e9dfe5}\nbody[data-ex=nback]{--g1:rgba(108,92,231,.75);--g2:rgba(96,165,250,.8);--b1:#d5d9e6;--b2:#e2e5ef;--b3:#dfe0ee}\n\nbody[data-ex=catch]{--g1:rgba(214,51,108,.8);--g2:rgba(246,128,140,.85);--b1:#dcd8e4;--b2:#e8e4ec;--b3:#e9dfe5}\nbody[data-ex=rotate]{--g1:rgba(20,170,150,.7);--g2:rgba(250,204,21,.75);--b1:#d7dde2;--b2:#e3e8ea;--b3:#e0e6e2}\nbody[data-ex=whatsnew]{--g1:rgba(108,92,231,.75);--g2:rgba(96,165,250,.8);--b1:#d5d9e6;--b2:#e2e5ef;--b3:#dfe0ee}\n.holes{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:100%;max-width:300px;margin:10px auto 0}\n.holes button{aspect-ratio:1;border-radius:50%;background:rgba(59,24,16,.1);box-shadow:inset 0 6px 14px rgba(59,24,16,.18);position:relative;overflow:hidden;border:0;padding:0}\n.holes i{position:absolute;inset:12%;border-radius:50%;background:linear-gradient(135deg,#f6808c,#d6336c);transform:translateY(120%);transition:transform .14s ease-out}\n.holes .up i{transform:none}.holes .sq i{border-radius:12%;background:linear-gradient(135deg,#9aa0ad,#5a5f6b)}\n.holes .hit i{transform:scale(1.15);opacity:0;transition:.25s}.holes .bad{background:rgba(217,58,43,.18)}.holes .gone i{transform:translateY(120%)}\n.rot{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;max-width:330px;margin:0 auto}\n.rot>div{aspect-ratio:1;border-radius:5px;background:var(--glass);box-shadow:var(--sh);display:flex;align-items:center;justify-content:center;padding:14%}\n.rot svg{width:100%;height:100%}.rot rect{fill:#3b1810}\n.wds{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:340px;margin:0 auto}\n.wds span,.wds button{padding:10px 12px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font:600 .82rem Manrope,sans-serif;letter-spacing:.03em;color:var(--black);border:0}\n.wds.pick button{cursor:pointer}.wds .okw{background:rgba(31,157,85,.18);color:var(--ok)}.wds .errw{background:rgba(217,58,43,.16);color:var(--err)}\n.mbar{height:4px;border-radius:2px;background:rgba(59,24,16,.1);max-width:300px;margin:22px auto 0;overflow:hidden}.mbar i{display:block;height:100%;background:#6C5CE7}\n.pho{display:grid;grid-template-columns:repeat(3,40px);gap:8px}.pho span{height:40px;border-radius:50%;background:rgba(255,255,255,.1);position:relative;overflow:hidden}.pho span.on:after{content:\"\";position:absolute;inset:6px;border-radius:50%;background:linear-gradient(135deg,#f6808c,#d6336c)}\n.prt{display:flex;gap:18px}.prt svg{width:70px;height:70px}.prt rect{fill:#fff}\n.pwd{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:240px}.pwd span{font-size:11px;font-weight:700;padding:6px 8px;border-radius:5px;background:rgba(255,255,255,.1);transition:.3s}.pwd span.nw{background:#fff;color:#3b1810}\n\n\nbody[data-ex=same]{--g1:rgba(214,51,108,.8);--g2:rgba(246,128,140,.85);--b1:#dcd8e4;--b2:#e8e4ec;--b3:#e9dfe5}\nbody[data-ex=traffic]{--g1:rgba(20,170,150,.7);--g2:rgba(250,204,21,.75);--b1:#d7dde2;--b2:#e3e8ea;--b3:#e0e6e2}\n.opt.wide{width:100%;margin-top:24px}\n.streams{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;max-width:300px;margin:6px auto 0}\n.streams>div{height:min(300px,31vh);border-radius:5px;background:var(--glass);box-shadow:var(--sh);display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 0;overflow:hidden}\n.streams span{font-size:26px;font-weight:600;line-height:1;color:var(--black);animation:sdrop .3s ease-out}.streams span.dg{color:#E8642C;font-weight:800}\n@keyframes sdrop{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}\n.same{display:flex;flex-direction:column;align-items:center;gap:22px;width:100%}\n.same .tgt{width:110px;height:110px;border-radius:5px;background:#3b1810;color:#fff;font-size:64px;display:flex;align-items:center;justify-content:center;box-shadow:var(--sh)}\n.four{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:300px}\n.four button{aspect-ratio:1.25;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-size:54px;border:0;color:var(--black)}\n.four .okb{background:rgba(31,157,85,.18)}.four .errb{background:rgba(217,58,43,.16)}\n.tl3{width:118px;padding:16px;border-radius:30px;background:#2a1410;display:flex;flex-direction:column;gap:14px;box-shadow:0 14px 30px rgba(42,20,16,.3)}\n.tl3 i{display:block;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.08)}\n.tl3 i.r.on{background:#ef4444;box-shadow:0 0 30px #ef4444}.tl3 i.y.on{background:#facc15;box-shadow:0 0 30px #facc15}.tl3 i.g.on{background:#22c55e;box-shadow:0 0 30px #22c55e}\n.tl3 i.blink{animation:tblink .22s steps(2) infinite}@keyframes tblink{50%{opacity:.15}}\n.pst{display:grid;grid-template-columns:40px 40px;gap:14px}.pst span{display:flex;flex-direction:column;gap:4px;align-items:center;font-size:16px;font-weight:600;color:#fff}.pst b{color:#FFB27A}\n.psm{display:flex;flex-direction:column;align-items:center;gap:10px}.psm .t{font-size:34px;color:#fff}.psm .f{display:grid;grid-template-columns:repeat(4,38px);gap:6px}.psm .f span{height:38px;border-radius:5px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff}.psm .f span.ok{background:rgba(255,255,255,.35)}\n.ptl{width:44px;padding:7px;border-radius:14px;background:rgba(0,0,0,.25);display:flex;flex-direction:column;gap:6px}.ptl i{aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.1)}.ptl i.on.r{background:#ef4444}.ptl i.on.y{background:#facc15}.ptl i.on.g{background:#22c55e}\n\n/* ===== \u0422\u0432\u043e\u0439 \u043c\u043e\u0437\u0433 \u0441\u0435\u0433\u043e\u0434\u043d\u044f + \u043e\u043f\u043b\u0430\u0442\u0430 ===== */\n.brw{padding:20px 22px 24px;display:flex;flex-direction:column;flex:1}\n.brk{font-size:12px;color:#7a6f6a;margin-top:26px}.brh{font-size:2.3rem;font-weight:600;line-height:1;letter-spacing:-.04em;margin-top:8px}\n.brb{background:rgba(255,255,255,.6);border-radius:5px;padding:4px 14px 14px;margin-top:18px}\n.brr{margin-top:12px}.brr .l{display:flex;justify-content:space-between;font-size:13px;font-weight:600}.brr .t{height:6px;border-radius:3px;background:rgba(59,24,16,.1);margin-top:6px;overflow:hidden}.brr .f{height:100%;width:0;border-radius:3px;background:#2a1410;transition:width 1s cubic-bezier(.2,.8,.2,1)}\n.brp{font-size:15px;line-height:1;margin-top:16px}.brp+.brp{margin-top:10px}\n.brbot{margin-top:auto;padding-top:20px}.brgo{display:block;width:100%;text-align:center;border-radius:5px;padding:15px;font:700 15px Manrope,sans-serif;background:#3b1810;color:#fff;border:0;cursor:pointer;margin-top:12px}\n.pzd{position:fixed;inset:0;z-index:55;background:rgba(14,12,16,.45);opacity:0;transition:opacity .3s}.pzd.on{opacity:1}\n.pzs{position:absolute;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;border-radius:14px 14px 0 0;color:#fff;font-family:Manrope,sans-serif;container-type:inline-size;transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.9,.3,1);\n background:radial-gradient(90% 55% at 85% 0%,rgba(242,120,58,.55),transparent 70%),radial-gradient(70% 50% at 0% 100%,rgba(226,72,48,.35),transparent 70%),#3b1810;box-shadow:0 -20px 60px rgba(59,24,16,.4)}\n.pzd.on .pzs{transform:none}\n.pzi{padding:34px 24px max(26px,env(safe-area-inset-bottom));text-align:center}\n.pzx{position:absolute;right:12px;top:12px;width:26px;height:26px;border-radius:50%;border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;opacity:.75;cursor:pointer}\n.pzt2{font-size:9.6cqw;font-weight:700;letter-spacing:-.03em;line-height:1;white-space:nowrap}.pzsub{font-size:4.55cqw;opacity:.7;margin-top:2px;white-space:nowrap}\n.pzg{position:relative;margin-top:48px}.pzg .dg{display:grid;grid-template-columns:repeat(15,1fr);gap:4px}.pzg i{aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.18)}.pzg i.b{background:#fff}\n.pzg i.cur{box-shadow:0 0 0 3px rgba(255,255,255,.35),0 0 10px rgba(255,255,255,.6)}.pzg i.fin{background:#fff;display:flex;align-items:center;justify-content:center;font-size:9px;color:#3b1810;transform:scale(1.55);box-shadow:0 0 12px rgba(255,255,255,.6)}\n.pzh{position:absolute;top:-36px;transform:translateX(-50%);font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:4px;white-space:nowrap;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3)}\n.pzh:after{content:\"\";position:absolute;left:50%;top:100%;transform:translateX(-50%);width:1.5px;height:8px;background:rgba(255,255,255,.55)}\n.pze{display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-top:8px}.pze span:first-child{opacity:.6}.pze span:last-child{opacity:.85}\n.pzseg{display:flex;background:rgba(255,255,255,.1);border-radius:5px;padding:3px;margin-top:18px}.pzseg button{flex:1;padding:9px;font:600 13px Manrope,sans-serif;border-radius:4px;border:0;background:none;color:#fff;opacity:.75;cursor:pointer}.pzseg .on{background:#fff;color:#3b1810;opacity:1}\n.pzp{margin-top:18px}.pzp b{font-size:56px;font-weight:800;letter-spacing:-2px;line-height:1}.pzp div{font-size:13px;opacity:.65;margin-top:4px}\n.pzc{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:16px}\n.pzc span{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 2px 9px;border-radius:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:700;opacity:0;animation:pscIn .5s ease-out forwards;animation-delay:var(--d)}\n.pzc i{width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,var(--c2),var(--c));animation:pscP 2s ease-in-out infinite;animation-delay:var(--d2)}\n@keyframes pscIn{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}\n@keyframes pscP{0%,70%,100%{transform:scale(1);box-shadow:0 0 6px var(--c)}35%{transform:scale(1.45);box-shadow:0 0 16px var(--c)}}\n.pzb{display:block;width:100%;margin-top:16px;background:#fff;color:#3b1810;border:0;border-radius:5px;padding:15px;font:800 16px Manrope,sans-serif;cursor:pointer}\nbody[data-ex=switch]{--g1:rgba(20,170,150,.7);--g2:rgba(250,204,21,.75);--b1:#d7dde2;--b2:#e3e8ea;--b3:#e0e6e2}\nbutton{font:inherit;cursor:pointer;color:inherit;border:0;background:none}\nbutton:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid var(--orange);outline-offset:3px}\n.u{font-family:Manrope,sans-serif}\n@keyframes pop{0%{transform:scale(.7);opacity:0}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}}\n@keyframes rise{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}\n@keyframes shake{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n.pop{animation:pop .3s ease-out}.rise{animation:rise .45s ease-out both}.shake{animation:shake .25s}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\nbody[data-sk=spd]{--g1:rgba(214,51,108,.8);--g2:rgba(246,128,140,.85);--b1:#dcd8e4;--b2:#e8e4ec;--b3:#e9dfe5}\nbody[data-sk=mem]{--g1:rgba(108,92,231,.75);--g2:rgba(96,165,250,.8);--b1:#d5d9e6;--b2:#e2e5ef;--b3:#dfe0ee}\nbody[data-sk=flx]{--g1:rgba(20,170,150,.7);--g2:rgba(250,204,21,.75);--b1:#d7dde2;--b2:#e3e8ea;--b3:#e0e6e2}\n.kq{width:100%;display:flex;flex-direction:column;align-items:center}\n.kgi{min-height:1.4em}\n.ks{min-height:120px;width:100%;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;font-size:2.6rem;font-weight:500;line-height:1;letter-spacing:-.01em;text-align:center}\n.ks .w{font-size:2.4rem;font-weight:600}.ks .sm{font-size:1.4rem}.ks .xs{font-size:1rem;line-height:1.3;font-weight:400}\n.kop{margin-top:20px}.kop .opt{padding:12px 6px;font-size:1rem;line-height:1}\n.kst{width:100%;min-height:200px;display:flex;align-items:center;justify-content:center;font-size:4rem;font-weight:500;line-height:1}\n.kgr{display:grid;gap:6px;width:100%;max-width:340px}\n.kgr button{aspect-ratio:1;border:0;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-family:Manrope,sans-serif;font-size:1.25rem;font-weight:500;color:var(--black);display:flex;align-items:center;justify-content:center;padding:0;line-height:1}\n.kgr.sm{gap:4px}.kgr.sm button{font-size:.95rem}\n.kgr button.dn{background:rgba(31,157,85,.18);color:var(--ok)}.kgr button.er{background:rgba(217,58,43,.2)}\n.kseq{max-width:300px;gap:10px}.kseq button.on{background:var(--orange);box-shadow:0 0 0 3px rgba(232,100,44,.3)}.kseq button.hint{outline:2px solid var(--orange)}\n.kpv{display:flex;flex-direction:column;align-items:center;gap:14px;color:#fff;text-align:center}.kpv .s{font-size:30px;font-weight:500;line-height:1;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}\n.kpv .o{display:grid;gap:6px}.kpv .o span{padding:8px 10px;border-radius:5px;background:rgba(255,255,255,.1);font-size:13px;line-height:1}.kpv .o span.ok{background:rgba(74,222,128,.3)}\n.kpg{display:grid;gap:4px;width:170px}.kpg span{aspect-ratio:1;border-radius:4px;background:rgba(255,255,255,.1);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center}.kpg span.ok{background:rgba(232,100,44,.85)}\n.dot{border-radius:50%;display:inline-block}\n.kfield{position:relative;width:260px;height:220px}.kfield i{position:absolute;width:26px;height:26px;margin:-13px}\n.kfield.mv i{animation:kdrift 3s ease-in-out infinite alternate}@keyframes kdrift{0%{transform:translate(-14px,-10px)}50%{transform:translate(12px,8px)}100%{transform:translate(-6px,14px)}}\n.karena{position:relative;width:100%;max-width:340px;height:300px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);overflow:hidden}.karena i{position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;background:#9ca3af}.karena i.t{background:var(--orange)}.karena i.d{background:#dc2626}.karena i.ok{background:var(--ok)}.karena i.er{background:var(--err)}\n.kmem button{font-size:2rem;aspect-ratio:.85}.kmem button.up{background:#fff}.kmem button.dn{background:rgba(31,157,85,.18)}\n.klamps{display:flex;gap:40px;justify-content:center}.klamps i{width:84px;height:84px;border-radius:50%;background:rgba(59,130,246,.18);transition:background .08s}.klamps i.on{background:#3B82F6;box-shadow:0 0 30px #3B82F6}.klamps i.o{background:rgba(232,100,44,.18)}.klamps i.o.on{background:var(--orange);box-shadow:0 0 30px var(--orange)}\n.knoise{height:44px;font-size:2rem;color:var(--muted);margin-top:18px}\n.kctl{width:100%;max-width:360px;display:flex;flex-direction:column;gap:8px}.kcr{display:grid;grid-template-columns:1fr auto 86px;align-items:center;gap:10px;padding:14px 16px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);text-align:left}\n.kcr span{font-weight:500}.kcr small{display:block;font-size:.72rem;color:var(--muted);font-weight:400}.kcr b{font-size:1.4rem;font-weight:500}.kcr b small{display:inline;font-size:.75rem}.kcr em{font-style:normal;font-size:.8rem;text-align:right}\n.kpairs{display:flex;flex-direction:column;gap:8px;width:100%;max-width:330px}.kpairs div{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 14px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-weight:500;color:var(--muted)}.kpairs span{color:var(--black);flex:1}.kpairs span+span{text-align:right}\n.kkey{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:.95rem;margin-bottom:6px}.kkey span{padding:8px 10px;border-radius:5px;background:var(--glass);box-shadow:var(--sh)}.kkey b{color:var(--orange);margin-right:4px;font-size:1.1rem;vertical-align:0;margin-left:0}\n.kdiff{display:flex;gap:14px;justify-content:center;width:100%}.kdiff>div{flex:1;max-width:165px}.kpat{display:grid;gap:3px}.kpat b{aspect-ratio:1;border-radius:3px;display:block}#db .kpat b{cursor:pointer}\n.kcnt{display:flex;flex-direction:column;gap:8px;width:100%}.kcnt div{display:grid;grid-template-columns:1fr 52px 44px 52px;align-items:center;gap:8px;padding:6px 10px;border-radius:5px;background:var(--glass);box-shadow:var(--sh)}.kcnt span{font-weight:600;text-align:left}.kcnt button{height:44px;border:0;border-radius:5px;background:#fff;font-size:1.4rem;color:var(--black)}.kcnt b{font-size:1.4rem;font-weight:500;text-align:center}\n.kin{min-height:1.6em;font-size:1.6rem;letter-spacing:.2em;font-weight:500;margin-top:8px}\n.kpad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:320px;margin:12px auto 0}.kpad button{height:clamp(42px,6.5vh,52px);border:0;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-family:Manrope,sans-serif;font-size:1.3rem;font-weight:500;color:var(--black)}\n.kchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}.kchips span,.kchips button{padding:12px 12px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-family:Manrope,sans-serif;font-size:.95rem;font-weight:500;line-height:1;border:0;color:var(--black)}\n.kchips span{font-size:1.1rem;padding:14px}.kchips button.ok{background:rgba(31,157,85,.18);color:var(--ok)}.kchips button.er{background:rgba(217,58,43,.16);color:var(--err)}\n#s-map{padding:24px 22px 40px}\n.pmk{font-size:.8rem;color:var(--muted)}.pmt{font-size:2.4rem;font-weight:400;letter-spacing:-.04em;line-height:1;margin-top:6px}.pms{font-size:.9rem;margin-top:10px}\n.pml{margin-top:22px}.pmh{display:flex;align-items:baseline;gap:10px;margin-bottom:10px}.pmh b{font-weight:600;font-size:1.05rem}.pmh span{font-size:.8rem;color:var(--muted)}\n.pmbuy{margin-left:auto;border:0;border-radius:5px;background:var(--brown);color:#fff;font:600 .8rem Manrope,sans-serif;padding:8px 12px}\n.pmg{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}\n.pmd{aspect-ratio:1;border:0;border-radius:5px;font:500 .9rem Manrope,sans-serif;color:var(--black);background:var(--glass);box-shadow:var(--sh);display:grid;place-items:center;padding:0}\n.pmd.done{background:var(--brown);color:#fff}.pmd.now{outline:2px solid var(--orange);outline-offset:1px}.pmd.future{background:rgba(255,255,255,.25);box-shadow:none;color:rgba(17,17,17,.35)}\n.pmd.missed,.pmd.pay{background:rgba(17,17,17,.06);box-shadow:none;color:rgba(17,17,17,.35)}.pmd i{font-style:normal;font-size:.7rem;opacity:.6}\n.pmleg{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;font-size:.75rem;color:var(--muted)}.pmleg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-2px}\n.pmleg i.done{background:var(--brown)}.pmleg i.open{background:#fff;box-shadow:var(--sh)}.pmleg i.missed{background:rgba(17,17,17,.1)}.pmleg i.future{background:rgba(255,255,255,.4)}\n.pmn{font-size:.8rem;color:var(--muted);margin-top:14px;line-height:1.3}.pmgift{margin-top:22px;width:100%;border:0;border-radius:5px;padding:14px;background:var(--glass);box-shadow:var(--sh);font:600 .95rem Manrope,sans-serif;color:var(--black)}\n.daytag{display:flex;justify-content:space-between;align-items:center}.maplink{border:0;background:none;font:500 .8rem Manrope,sans-serif;color:var(--black);text-decoration:underline;text-underline-offset:3px;padding:6px 0}\n.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:60;background:#3b1810;color:#fff;padding:12px 16px;border-radius:5px;font:500 .85rem Manrope,sans-serif;box-shadow:var(--sh);max-width:90vw;text-align:center}\n.awl{display:block;width:100%;margin-top:14px;background:none;border:0;color:#fff;opacity:.65;font:500 13px Manrope,sans-serif;cursor:pointer}\n.ofs .pzi{padding-top:30px}.ofk{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#FFB27A}.oft{font-size:26px;font-weight:700;line-height:1.1;margin-top:10px;letter-spacing:-.5px}\n.ofls{display:flex;flex-direction:column;gap:8px;margin-top:18px;text-align:left}.ofl{display:flex;justify-content:space-between;align-items:center;padding:13px 14px;border-radius:5px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06)}\n.ofl b{display:block;font-size:15px}.ofl small{font-size:12px;opacity:.65}.ofl i{font-style:normal;width:30px;height:30px;border-radius:50%;background:#fff;color:#3b1810;display:grid;place-items:center;font-weight:800}.ofl.paid{opacity:.6}.ofl.paid i{background:rgba(255,255,255,.2);color:#fff}\n.ofp{display:flex;justify-content:center;align-items:baseline;gap:10px;margin-top:20px}.ofp b{font-size:54px;font-weight:800;letter-spacing:-2px;line-height:1}.ofp s{font-size:20px;opacity:.5}.ofu{font-size:13px;opacity:.7;margin-top:4px}\n.pzb small{display:block;font-size:12px;font-weight:600;color:#C2410C;margin-top:3px}\n.oftm{display:flex;justify-content:center;gap:6px;margin-top:26px}.oftm span{width:44px;height:60px;border-radius:8px;background:linear-gradient(170deg,rgba(255,255,255,.22),rgba(255,255,255,.05) 50%,rgba(124,92,255,.35));border:1px solid rgba(255,255,255,.3);display:grid;place-items:center;font-size:32px;font-weight:800}.oftm em{font-style:normal;font-size:28px;font-weight:800;align-self:center;opacity:.8}\n.ofbig{margin:22px auto 0;font-size:64px;font-weight:800;letter-spacing:-3px;line-height:1;text-shadow:3px 3px 0 #FF8A3D,6px 6px 18px rgba(0,0,0,.4)}.ofbig span{display:block;width:max-content;margin:12px auto 0;font-size:20px;letter-spacing:0;padding:10px 18px;border-radius:12px;background:linear-gradient(170deg,rgba(255,255,255,.2),rgba(124,92,255,.4));border:1px solid rgba(255,255,255,.3);text-shadow:none}\n.ofgift{font-size:84px;margin-top:16px;line-height:1}.ofsub{font-size:14px;opacity:.75;margin-top:12px;line-height:1.35}\n.f90{margin-top:16px;border:1px solid rgba(255,255,255,.18);border-radius:5px;padding:6px 14px;text-align:left;background:rgba(255,255,255,.05)}.f90 div{display:flex;justify-content:space-between;padding:7px 0;font-size:13px}.f90 span{opacity:.75}\n.certd{display:flex;align-items:center;justify-content:center;padding:16px}.certw{position:relative;width:100%;max-width:380px;background:#f3f1f4;border-radius:8px;padding:40px 16px 16px;transform:translateY(20px);transition:transform .35s}.certd.on .certw{transform:none}.certw .pzx{border-color:rgba(0,0,0,.2);color:#333}\n.cert{background:#fff;border-radius:5px;padding:24px 22px;color:#2a1410;text-align:left;min-height:420px;display:flex;flex-direction:column;background-image:radial-gradient(80% 30% at 70% 100%,rgba(242,120,58,.35),transparent 70%),radial-gradient(60% 25% at 10% 100%,rgba(250,204,21,.3),transparent 70%)}\n.ctl{font-size:10px;font-weight:600;line-height:1.1}.ctk{margin-top:34px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#E8642C}.ctt{font-size:24px;font-weight:600;line-height:1.1;margin-top:8px}\n.ctg{margin-top:22px;font-size:11px;color:#7a6f6a}.ctn{font-size:20px;font-weight:600;margin-top:4px}.ctd{font-size:12px;color:#5a4a44;margin-top:12px;line-height:1.35}.ctdt{margin-top:auto;font-size:11px;color:#7a6f6a}\n#cname{width:100%;margin-top:12px;padding:13px;border-radius:5px;border:1px solid rgba(0,0,0,.15);font:500 15px Manrope,sans-serif}.certw .pzb{background:#3b1810;color:#fff}\n@media print{body.printcert>*{display:none!important}body.printcert .certd{display:block!important;position:static;background:none;opacity:1}body.printcert .certw{box-shadow:none;background:none;padding:0;max-width:none}body.printcert .certw>*:not(#cbox){display:none!important}body.printcert .cert{min-height:90vh}}\n\n\n#app{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column}\n.hd{padding:22px 22px 0;display:flex;justify-content:flex-end;align-items:flex-start;gap:14px}\n.tri{display:flex;gap:16px;font-size:.78rem;line-height:1.15}\n.tri span{display:block;color:var(--muted)}\n.logo{display:flex;gap:7px;align-items:center;flex:none}\n.logo img{height:22px;width:auto;display:block}.lmark{display:none!important}.lname{display:none;font-size:1rem;line-height:1.05;font-weight:400;text-align:left;letter-spacing:-.01em}body:not(.full) .lname{display:block}.logo{gap:10px;color:var(--black);text-decoration:none}body:not(.full) .lfull{display:none!important}body:not(.full) .lmark{display:block!important;height:22px!important}body:not(.full) .lname{font-size:11px!important;line-height:1.05!important}body:not(.full) .logo{gap:7px!important}\n.logo b{font-family:Unbounded,sans-serif;font-weight:500;font-size:.5rem;letter-spacing:.06em;line-height:1.25}\n@media(max-width:380px){.tri{gap:10px;font-size:.7rem}}\n\n\n.screen{display:none;flex-direction:column;flex:1}.screen.active{display:flex}\n.intro{padding:28px 22px 0}\n.eyebrow{font-size:.8rem;color:var(--muted);margin-bottom:14px}\n.ititle{font-size:clamp(3.4rem,17vw,5rem);font-weight:400;line-height:.95;letter-spacing:-.045em;margin-bottom:18px}.ititle.lt{font-size:clamp(2.6rem,13vw,4rem)}\n.itask{font-size:1.05rem;line-height:1.35;max-width:360px;margin-bottom:26px;height:2.7em;overflow:hidden}.itask b{font-weight:600}\n.chal{margin:30px 0 14px;font-family:Manrope,sans-serif;font-size:clamp(1.3rem,5.6vw,1.6rem);line-height:1.15;letter-spacing:-.01em;text-align:center}\n.chal b{font-weight:500}\n.btns{padding:0 22px;display:flex;flex-direction:column;gap:12px}\n.start{background:var(--brown);color:var(--white);border-radius:5px;padding:18px 20px 22px;display:grid;grid-template-columns:auto 1fr;row-gap:22px;text-align:left;box-shadow:0 10px 30px rgba(59,24,16,.25)}\n.dots{display:flex;gap:4px;align-items:center;flex-shrink:0;margin-right:10px}\n.dots i{width:8px;height:8px;border-radius:50%;border:1.3px solid #fff}.dots i.on{background:#fff}.dots i.cur{background:rgba(255,255,255,.45)}\n.sm{font-size:.72rem;line-height:1.15;justify-self:end;text-align:left;opacity:.9}\n.go{grid-column:1/-1;justify-self:center;display:flex;align-items:center;gap:12px;font-family:Manrope,sans-serif;font-size:clamp(2.4rem,11vw,3.2rem);font-weight:400;letter-spacing:-.02em;line-height:1}\n.go i{font-style:normal;width:.85em;height:.85em;border-radius:50%;background:#fff;color:var(--brown);display:grid;place-items:center;transition:transform .2s}\n.start:hover .go i{transform:translateX(4px)}\n.pv{grid-column:1/-1;display:grid;place-items:center;background:rgba(255,255,255,.07);border-radius:5px;padding:18px 14px;height:200px;overflow:hidden}\n.pv *{transition:color .25s,background .25s,opacity .25s}\n.pw{font-family:Manrope,sans-serif;font-size:2.4rem;font-weight:500;letter-spacing:-.02em;text-align:center}\n.po{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:14px;width:100%}\n.po span{font-size:.62rem;letter-spacing:.04em;text-align:center;padding:8px 4px;border-radius:5px;background:rgba(255,255,255,.1)}\n.po span.ok{background:rgba(74,222,128,.25);color:#4ade80}\n.psg{display:grid;grid-template-columns:repeat(5,30px);gap:4px}\n.psg span{height:30px;border-radius:5px;background:rgba(255,255,255,.12);display:grid;place-items:center;font-size:.85rem}\n.psg span.d{opacity:.2}.psg span.n{background:#E8642C}\n.png{display:grid;grid-template-columns:repeat(3,44px);gap:6px}\n.png span{height:44px;border-radius:5px;background:rgba(255,255,255,.12)}\n.png span.on{background:linear-gradient(135deg,#f2a040,#e2482f)}\n.psw{width:100%;max-width:260px;display:grid;grid-template-rows:1fr 1fr;border-radius:5px;overflow:hidden;background:rgba(255,255,255,.08);height:150px}\n.psw span{display:grid;place-items:center;position:relative;font-family:Manrope,sans-serif;font-size:2.6rem;font-weight:300}\n.psw span:first-child{border-bottom:1px solid rgba(255,255,255,.15)}\n.psw small{position:absolute;top:7px;left:10px;font-size:.6rem;opacity:.6;font-family:Manrope,sans-serif}\n.ln{grid-column:1/-1;justify-self:center;width:62%;height:6px;border-radius:5px;background:rgba(255,255,255,.25)}\n.start:active,.btn:active,.promo:active{transform:translateY(1px)}\n.btn{width:100%;padding:20px;border-radius:5px;background:var(--brown);color:#fff;font-family:Manrope,sans-serif;font-size:1.25rem;box-shadow:0 10px 30px rgba(59,24,16,.22)}\n.btn i{font-style:normal;margin-left:8px}\n#b-rep.btn{margin-top:4px}\n.btn.alt{background:var(--glass);color:var(--black);box-shadow:var(--sh)}\n.lvb{padding:16px 18px;border-radius:5px;background:var(--glass);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:var(--sh)}\n.lvh{display:flex;justify-content:space-between;align-items:center;gap:10px;font-family:Manrope,sans-serif;font-weight:500;font-size:1.05rem}\n.chip{font-family:Manrope,sans-serif;font-size:.7rem;font-weight:500;padding:4px 9px;border-radius:5px;background:rgba(17,17,17,.07);color:var(--muted);white-space:nowrap}\n.chip.open{background:var(--orange);color:#fff}.chip.ok{background:var(--ok);color:#fff}\n.lvt{font-size:.85rem;color:#333;margin-top:6px;line-height:1.3}\n.btn2{margin-top:12px;width:100%;padding:14px;border-radius:5px;background:var(--orange);color:#fff;font-family:Manrope,sans-serif;font-size:1rem;font-weight:500}\n.promo{display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:5px;background:var(--glass);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:var(--sh);text-decoration:none;color:inherit}\n.pt{font-family:Manrope,sans-serif;font-weight:500;font-size:.92rem;margin-bottom:2px}\n.ps{font-size:.75rem;color:var(--muted)}.pa{margin-left:auto;color:var(--orange);font-weight:600}\n.about{margin:22px 22px 32px;padding-top:6px;border-top:1px solid var(--line)}\n.ab{padding:8px 0}\n.abh{font-family:Manrope,sans-serif;font-weight:500;font-size:1rem}\ndetails.ab summary{list-style:none;cursor:pointer;display:flex;justify-content:flex-start;gap:10px;align-items:center;min-height:30px}\ndetails.ab summary::-webkit-details-marker{display:none}\ndetails.ab summary::after{content:\"\";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg);transition:transform .25s;flex:none}\ndetails.ab[open] summary::after{transform:translateY(2px) rotate(-135deg)}\ndetails.ab[open] summary{margin-bottom:8px}\n.ab p{font-size:.88rem;line-height:1.2;color:#333}\n.ab ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}\n.ab li{font-size:.75rem;font-weight:500;padding:6px 11px;border-radius:5px;background:var(--glass)}\n.next{font-size:.8rem;color:var(--muted);text-align:center;padding:4px 0}.next b{color:var(--black);font-weight:500}\n\n\n.gtop button{color:var(--black);width:44px;height:44px;margin-right:-11px;display:grid;place-items:center;opacity:.7}.gtop button:hover{opacity:1}\n.snd{background:none;border:0;color:var(--muted);width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.gtop{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:24px 22px 0;font-size:.8rem;color:var(--muted)}.gtop span:first-child{font-family:Manrope,sans-serif;font-weight:500;font-size:1rem;color:var(--black)}\n.donemsg{font-size:3.4rem;font-weight:400;letter-spacing:-.03em}\n.cbar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:16px 22px 14px}\n.ci{text-align:left}\n.cv{font-size:2.6rem;font-weight:300;line-height:1;letter-spacing:-.03em}\n.ci:first-child .cv{color:var(--orange)}\n.cl{font-size:.72rem;color:var(--muted);margin-top:4px}\n.tline{height:4px;margin:0 22px;border-radius:5px;background:rgba(17,17,17,.08);overflow:hidden}\n.tfill{height:100%;background:linear-gradient(90deg,#f2a040,#e2482f);transition:width .1s linear;width:100%;border-radius:5px}\n.game{flex:1;display:flex;flex-direction:column;padding:26px 22px 24px;min-height:440px}\n.gc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:0;text-align:center;width:100%}\n.gi{font-size:1.15rem;font-weight:500;color:var(--black);margin-bottom:18px}.gi b{color:var(--orange);font-size:1.6em;font-weight:600;margin-left:4px;vertical-align:-2px}\n.gw{font-size:clamp(2.1rem,10.5vw,3.6rem);font-weight:500;line-height:1;letter-spacing:-.03em}\n.gh{font-size:.75rem;color:var(--muted);margin-top:12px}\n.opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:24px}\n.opt{padding:16px 8px;min-height:56px;border-radius:5px;background:var(--glass);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:var(--sh);font-family:Manrope,sans-serif;font-size:.85rem;font-weight:500;letter-spacing:.02em;transition:background .15s}\n.opt.ok{background:rgba(31,157,85,.16);color:var(--ok)}\n.opt.err{background:rgba(217,58,43,.14);color:var(--err)}\n.opt.big{font-size:1.05rem;min-height:64px}\n.fb{text-align:center;height:22px;font-size:.85rem;font-weight:500;margin-top:12px}\n.sg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:100%;aspect-ratio:1}\n.sg button{border-radius:5px;background:var(--glass);box-shadow:var(--sh);font-family:Manrope,sans-serif;font-weight:400;font-size:clamp(1.2rem,6vw,1.8rem);transition:background .15s,color .15s,opacity .15s}\n.sg button.done{background:transparent;box-shadow:none;color:rgba(17,17,17,.18)}\n.sg button.err{background:rgba(217,58,43,.15);color:var(--err)}\n.ng{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:330px;aspect-ratio:1}\n.ng div{border-radius:5px;background:var(--glass);box-shadow:var(--sh);transition:background .12s}\n.ng div.on{background:linear-gradient(135deg,#f2a040,#e2482f)}\n.sw{width:100%;display:grid;grid-template-rows:1fr 1fr;height:270px;border-radius:5px;overflow:hidden;background:var(--glass);box-shadow:var(--sh)}\n.sw>div{display:grid;place-items:center;position:relative;transition:background .15s}\n.sw>div:first-child{border-bottom:1px solid var(--line)}\n.sw i{position:absolute;top:12px;left:16px;font-style:normal;font-size:.8rem;color:var(--muted)}\n.sw b{font-family:Manrope,sans-serif;font-size:4.4rem;font-weight:300;line-height:1}\n.sw>div.act{background:rgba(255,255,255,.55)}\n\n\n.res{padding:24px 22px;display:flex;flex-direction:column}\n.rtop{margin-bottom:22px}\n.rl{font-size:.8rem;color:var(--muted);margin-bottom:8px}\n.rn{font-size:clamp(5rem,26vw,7rem);font-weight:300;line-height:.9;letter-spacing:-.05em}\n.rn em{font-style:normal}.rn small{font-size:.3em;letter-spacing:0;color:var(--muted);margin-left:4px}\n.rt{font-family:Manrope,sans-serif;font-size:1.3rem;line-height:1.2;margin-top:14px;letter-spacing:-.01em}\n.rt.ok{font-size:1.6rem;font-weight:500;color:var(--ok)}\n.rbest{font-size:.8rem;color:var(--muted);margin-top:8px}\n.rstats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}\n.rs{padding:14px 16px;border-radius:5px;background:var(--glass);box-shadow:var(--sh)}\n.rv{font-family:Manrope,sans-serif;font-size:1.6rem;font-weight:400;letter-spacing:-.02em}\n.rsl{font-size:.72rem;color:var(--muted);margin-top:2px}\n.rlbl{font-size:.85rem;color:var(--muted);margin-top:6px}\n#res .rlbl{margin:2px 0 8px}\n@media(max-height:700px){#res .rn{font-size:clamp(3.4rem,10dvh,6rem)}#res .rt{margin-top:2px}body:not(.paid) #res .rstats{display:none}}\n.rl.pass{color:var(--ok)!important;font-weight:500}\n.nxt{margin-top:12px;padding:18px;border-radius:5px;background:var(--glass);box-shadow:var(--sh);border-left:3px solid var(--orange);font-size:.9rem;line-height:1.35}.nxt b{font-weight:600}.nxh{font-size:1.15rem;font-weight:500;margin-bottom:6px}\n.rep{display:block;margin:4px auto 14px;padding:8px 14px;min-height:40px;font-size:.9rem;color:var(--muted)}\n.rep:hover{color:var(--black)}\n.hint{font-size:.8rem;color:var(--muted);text-align:center;margin-top:8px}\n.sci{padding:16px;border-radius:5px;background:rgba(255,255,255,.35);font-size:.88rem;color:#333;line-height:1.35}\n\n\n@keyframes deny{0%,100%{transform:none}8%{transform:translateX(-20px) rotate(-1.5deg)}16%{transform:translateX(18px) rotate(1.2deg)}24%{transform:translateX(-17px) rotate(-1deg)}32%{transform:translateX(15px) rotate(.8deg)}40%{transform:translateX(-13px)}48%{transform:translateX(11px)}56%{transform:translateX(-9px)}64%{transform:translateX(7px)}72%{transform:translateX(-5px)}80%{transform:translateX(3px)}90%{transform:translateX(-1px)}}\n@keyframes redflash{0%,100%{color:inherit}20%,60%{color:var(--err)}}\n.deny{animation:deny 1.2s ease-out}.deny .rn em{animation:redflash 1.6s}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:20}\n#promo{position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));width:calc(100% - 44px);max-width:436px;z-index:5;background:rgba(255,255,255,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 10px 30px rgba(40,30,60,.18)}\nbody.paid #promo,body.ingame #promo{display:none}#s-game{padding-bottom:12px!important}#s-game .game{padding-bottom:28px}\n.awd{position:fixed;inset:0;z-index:50;background:rgba(14,12,16,.62);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);display:flex;justify-content:center;align-items:flex-start;padding:max(28px,env(safe-area-inset-top)) 18px 0;opacity:0;transition:opacity .35s}\n.awd.on{opacity:1}\n.awp{position:relative;width:100%;max-width:400px;border-radius:5px;overflow:hidden;color:#fff;text-align:center;font-family:Manrope,sans-serif;transform:translateY(-14px) scale(.97);transition:transform .45s cubic-bezier(.2,.9,.3,1.2);\nbackground:radial-gradient(80% 40% at 50% 34%,var(--ag1),transparent 70%),radial-gradient(70% 35% at 80% 100%,var(--ag2),transparent 70%),linear-gradient(165deg,rgba(52,54,62,.86),rgba(24,25,30,.93));border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(20px) saturate(140%);-webkit-backdrop-filter:blur(20px) saturate(140%);box-shadow:0 30px 70px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.22)}\n.awd.on .awp{transform:none}\n.awi{position:relative;min-height:min(572px,calc(100vh - 110px));padding:26px 20px 22px;display:flex;flex-direction:column;align-items:center}\n.awx{position:absolute;right:12px;top:12px;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);opacity:.75;cursor:pointer}\n.awk{font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--aacc)}\n.awt{font-size:22px;font-weight:800;line-height:1.15;margin-top:8px;letter-spacing:-.4px}\n.aws{font-size:13px;opacity:.65;margin-top:8px}\n.awa{position:relative;width:260px;height:230px;margin:26px 0 22px;display:flex;align-items:center;justify-content:center}\n.awsc{position:relative;width:230px;height:200px;transform:perspective(700px) rotateX(12deg) rotateY(-20deg) rotateZ(-4deg);transform-style:preserve-3d;animation:awf 5s ease-in-out infinite}\n@keyframes awf{50%{transform:perspective(700px) rotateX(8deg) rotateY(-12deg) rotateZ(-3deg) translateY(-4px)}}\n.awsh{position:absolute;background:var(--ab1);box-shadow:inset 0 -6px 14px rgba(0,0,0,.18),inset 0 4px 10px rgba(255,255,255,.25)}\n.awsh.s1{width:120px;height:120px;border-radius:50%;right:6px;top:6px}\n.awsh.s2{width:150px;height:100px;border-radius:22px;right:0;top:14px;transform:rotate(10deg)}\n.awsh.s3{width:120px;height:120px;right:8px;top:4px;border-radius:18px;transform:rotate(45deg) scale(.9)}\n.awbig{position:absolute;left:0;right:0;top:-6px;text-align:center;font-weight:800;font-size:150px;line-height:1;letter-spacing:-6px;color:#fff;text-shadow:1px 1px 0 #e7e3ec,2px 2px 0 #dcd6e2,3px 3px 0 #d2cbda,4px 4px 0 #c8c0d1,5px 5px 0 var(--ab1),6px 6px 0 var(--ab1),7px 7px 0 var(--ab1),8px 8px 0 var(--ab1),10px 14px 22px rgba(0,0,0,.4)}\n.awg{position:absolute;left:4px;right:4px;bottom:0;height:96px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:12px;background:linear-gradient(170deg,rgba(255,255,255,.22),rgba(255,255,255,.06) 35%,var(--agt1) 70%,var(--agt2));backdrop-filter:blur(9px) saturate(150%);-webkit-backdrop-filter:blur(9px);border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 18px 30px rgba(0,0,0,.35);transform:translateZ(30px)}\n.awg span{font-size:30px;font-weight:800;color:#fff;letter-spacing:-.5px}\n.awg i{font-style:normal;width:34px;height:34px;border-radius:50%;background:#fff;color:var(--ab1);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800}\n.awpc{margin-top:auto;font-size:24px;font-weight:800;line-height:1.2;letter-spacing:-.4px}.awpc b{color:var(--aacc)}\n.awb{margin-top:20px;width:100%;border-radius:5px;padding:13px 0;font:700 14px Manrope,sans-serif;color:#fff;cursor:pointer;background:var(--abt);backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -1px 0 rgba(0,0,0,.08),0 10px 24px var(--ash)}\n.awh{position:fixed;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));text-align:center;color:#fff;font-size:11.5px;font-weight:600;opacity:.7}\n.aw-o{--ag1:rgba(255,122,69,.30);--ag2:rgba(200,50,90,.22);--aacc:#FFA867;--ash:rgba(255,122,69,.5);--ab1:#FF8A3D;--abt:rgba(255,205,175,.5);--agt1:rgba(255,122,69,.45);--agt2:rgba(79,90,230,.75)}\n.aw-v{--ag1:rgba(124,92,255,.32);--ag2:rgba(79,139,255,.22);--aacc:#B3A8FF;--ash:rgba(124,92,255,.5);--ab1:#9C8CFF;--abt:rgba(215,208,255,.5);--agt1:rgba(124,92,255,.45);--agt2:rgba(255,122,69,.6)}\n.aw-t{--ag1:rgba(20,170,150,.28);--ag2:rgba(250,204,21,.14);--aacc:#5ED6BD;--ash:rgba(20,170,150,.5);--ab1:#2BB89C;--abt:rgba(175,235,222,.5);--agt1:rgba(43,184,156,.45);--agt2:rgba(70,90,220,.7)}\n\nbody:not(.paid) .screen{padding-bottom:92px}\n.out{background:transparent!important;color:var(--brown)!important;border:1.5px solid var(--brown)!important;box-shadow:none!important}\n.praise{border-radius:5px;padding:18px 20px;color:#fff;background:linear-gradient(135deg,#f2a040,#e2482f);box-shadow:0 10px 30px rgba(226,72,47,.25);margin-bottom:4px}\n.praise b{display:block;font-family:Manrope,sans-serif;font-weight:500;font-size:1.5rem;letter-spacing:-.01em}\n.praise span{font-size:.9rem;opacity:.95}\n.nextc{width:100%;display:flex;align-items:center;gap:14px;text-align:left;padding:16px 16px 16px 20px;border-radius:5px;background:#fff;box-shadow:var(--sh)}\n.nextc small{display:block;font-size:.75rem;color:var(--muted)}\n.nextc strong{display:block;font-family:Manrope,sans-serif;font-weight:500;font-size:1.3rem;letter-spacing:-.01em}\n.nextc i{margin-left:auto;flex:none;width:46px;height:46px;border-radius:50%;background:var(--brown);color:#fff;display:grid;place-items:center}\n#res{flex:1}\n.res{min-height:100%}.rmain{flex:1;display:flex;flex-direction:column;justify-content:center}.res>.rstats{flex:none;margin-top:16px!important;margin-bottom:0}\n\n\n\n\n/* ===== \u0410\u043d\u0438\u043c\u0430\u0446\u0438\u044f \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u044d\u043a\u0440\u0430\u043d\u0430 ===== */\n@keyframes hlUp{from{transform:translateY(105%)}to{transform:none}}\n@keyframes hlFade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n@keyframes hlCard{from{opacity:0;transform:translateY(48px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes hlRow{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}\n@keyframes hlPop{0%{transform:scale(0)}70%{transform:scale(1.25)}100%{transform:scale(1)}}\n@keyframes hlShine{from{transform:translateX(-120%) skewX(-18deg)}to{transform:translateX(320%) skewX(-18deg)}}\n@keyframes hlPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.45)}50%{box-shadow:0 0 0 10px rgba(255,255,255,0)}}\n#s-hello.anim .hla{animation:hlFade .7s cubic-bezier(.2,.8,.2,1) var(--d,0s) both}\n#s-hello .hlm{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em;margin-bottom:-.06em}\n#s-hello.anim .hlm>span{display:inline-block;animation:hlUp .95s cubic-bezier(.2,.85,.2,1) var(--d,0s) both}\n#s-hello .hlc{position:relative;overflow:hidden}\n#s-hello.anim .hlc{animation:hlCard 1s cubic-bezier(.2,.8,.2,1) .6s both}\n#s-hello .hlc::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);transform:translateX(-120%) skewX(-18deg);pointer-events:none}\n#s-hello.anim .hlc::after{animation:hlShine 1.3s ease-in-out 1.9s both}\n#s-hello:not(.anim) .hla,#s-hello:not(.anim) .hlc,#s-hello:not(.anim) .hll>span{opacity:0}\n#s-hello .hlm>span{display:inline-block}\n#s-hello:not(.anim) .hlm>span{transform:translateY(105%)}\n#s-hello.anim .hll>span{animation:hlRow .6s cubic-bezier(.2,.8,.2,1) var(--d,0s) both}\n#s-hello.anim .hll b{animation:hlPop .55s cubic-bezier(.3,1.5,.5,1) calc(var(--d,0s) + .12s) both}\n#s-hello .hll>span:nth-child(1) b{--d:1.05s}#s-hello .hll>span:nth-child(2) b{--d:1.2s}#s-hello .hll>span:nth-child(3) b{--d:1.35s}#s-hello .hll>span:nth-child(4) b{--d:1.5s}\n#s-hello.anim .go i{animation:hlPulse 2.2s ease-in-out 2.6s infinite}\n@media(prefers-reduced-motion:reduce){#s-hello *,#s-hello .hlc::after{animation:none!important}#s-hello .hla,#s-hello .hlc,#s-hello .hll>span{opacity:1!important}#s-hello .hlm>span{transform:none!important}}\n\n/* \u043f\u0435\u0440\u0432\u044b\u0439 \u044d\u043a\u0440\u0430\u043d: \u0441\u0435\u0442\u043a\u0430 \u043c\u0438\u043d\u0438-\u043a\u0430\u0440\u0442\u0438\u043d\u043e\u043a */\n.hlg{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1.4dvh,12px);padding:4px 0}\n.hlg .tlv{width:60px;height:60px;box-shadow:0 6px 16px rgba(0,0,0,.25)}\n.hlg .tpv{transform:translate(-50%,-50%) scale(.316)}\n@media(max-height:780px){.hlg .tlv{width:52px;height:52px}.hlg .tpv{transform:translate(-50%,-50%) scale(.274)}}\n@media(max-height:660px){.hlg .tlv{width:44px;height:44px}.hlg .tpv{transform:translate(-50%,-50%) scale(.232)}}\n.hls{font-size:clamp(.82rem,1.95dvh,.95rem);line-height:1.25;color:rgba(255,255,255,.75);text-align:center}\n.hlc .hlk,.hlc .hlh{text-align:center}\n@keyframes hlIn{0%{opacity:0;transform:translateY(16px) scale(.4)}70%{opacity:1;transform:translateY(-3px) scale(1.08)}100%{opacity:1;transform:none}}\n@keyframes hlWave{0%,16%,100%{transform:none}8%{transform:translateY(-7px) scale(1.1)}}\n#s-hello.anim .hlv{animation:hlIn .55s cubic-bezier(.3,1.3,.5,1) var(--d,0s) both,hlWave 4.2s ease-in-out calc(2.6s + var(--k)*.3s) infinite}\n#s-hello:not(.anim) .hlv{opacity:0}\n\n/* \u044d\u043a\u0440\u0430\u043d \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430: \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0435 \u0443\u043f\u0440\u0430\u0436\u043d\u0435\u043d\u0438\u0435 \u0441 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u043e\u0439, \u0437\u0430\u043c\u0435\u0442\u043d\u0430\u044f \u043f\u043b\u0430\u0448\u043a\u0430 */\n.btn+.nextc,#b-main+.nextc{margin-top:10px}\n.nextc .nxv{width:52px;height:52px}\n.nextc .nxv .tpv{transform:translate(-50%,-50%) scale(.274)}\n@media(max-height:700px){.nextc .nxv{width:44px;height:44px}.nextc .nxv .tpv{transform:translate(-50%,-50%) scale(.232)}}\n#promo .pa{flex:none;width:34px;height:34px;border-radius:50%;background:var(--orange);color:#fff;display:grid;place-items:center;font-size:1rem;margin-left:auto}\n#promo{overflow:hidden}\n#promo::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-150%) skewX(-18deg);pointer-events:none}\n@keyframes prIn{from{opacity:0;transform:translate(-50%,30px)}to{opacity:1;transform:translate(-50%,0)}}\n@keyframes prShine{from{transform:translateX(-150%) skewX(-18deg)}to{transform:translateX(420%) skewX(-18deg)}}\n@keyframes prNudge{0%,60%,100%{transform:none}30%{transform:translateX(5px)}}\nbody.onres #promo{animation:prIn .6s cubic-bezier(.2,.8,.2,1) .7s both}\nbody.onres #promo::after{animation:prShine 1.2s ease-in-out 1.5s both}\nbody.onres #promo .pa{animation:prNudge 1.8s ease-in-out 1.8s infinite}\n@media(prefers-reduced-motion:reduce){body.onres #promo,body.onres #promo::after,body.onres #promo .pa{animation:none!important}}\n\n/* \u0441\u0432\u043e\u0438 \u0437\u043d\u0430\u0447\u043a\u0438 \u0432\u043c\u0435\u0441\u0442\u043e \u044d\u043c\u043e\u0434\u0437\u0438 */\n.ic{display:inline-flex;width:1em;height:1em;line-height:0;vertical-align:middle;pointer-events:none}\n.ic svg{width:100%;height:100%;display:block}\n.opt .ic{width:34px;height:34px}\n.kgr button .ic{width:.95em;height:.95em}\n.kpg .ic{width:70%;height:70%}\n.same .tgt{font-size:62px}\n.four button{font-size:50px;color:var(--brown)}\n.psm .t{font-size:32px}.psm .f span{font-size:21px}\n\n/* ===== \u041a\u043d\u043e\u043f\u043a\u0430 \u00ab\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c\u00bb, \u043d\u0430\u043f\u043e\u043c\u0438\u043d\u0430\u043d\u0438\u0435, \u0431\u0435\u0437 \u043f\u0440\u0438\u0431\u043b\u0438\u0436\u0435\u043d\u0438\u044f ===== */\nhtml,body,#app,#app *{touch-action:manipulation}\n#app{-webkit-text-size-adjust:100%;text-size-adjust:100%}\n#inst{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:5px;padding:5px 12px 5px 5px;background:rgba(255,255,255,.75);box-shadow:0 4px 14px rgba(59,24,16,.08);font:inherit;font-size:13px;font-weight:600;color:var(--black);cursor:pointer;margin-right:auto;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}\n#inst img{width:26px;height:26px;border-radius:6px}\nbody.ingame #inst{display:none}\n.hd{display:flex;align-items:center}\n.insi{width:64px;height:64px;border-radius:14px;display:block;margin:0 auto 12px}\n.insl{list-style:none;margin:18px 0 0;padding:0;text-align:left;display:flex;flex-direction:column;gap:16px}\n.insl li{display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.3}\n.insl li>b{flex:none;width:28px;height:28px;border-radius:50%;background:#fff;color:var(--brown);display:grid;place-items:center;font-size:13px;font-weight:800}\n.insl i{display:inline-block;width:22px;height:22px;vertical-align:-5px}\n.insl svg{width:100%;height:100%}\n.insl small{display:block;margin-top:4px;font-size:12.5px;opacity:.7}\n.remb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}\n.remb .pzb{margin-top:0;display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 8px}\n.remb .pzb .ic{width:20px;height:20px}\n.remb .pzb.alt{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.3)}\n.remn{display:block;margin:14px auto 0;border:0;background:none;color:rgba(255,255,255,.6);font:inherit;font-size:13px;cursor:pointer}\n\n/* \u043e\u043a\u043d\u043e \u00ab\u041e \u0442\u0440\u0435\u043d\u0430\u0436\u0451\u0440\u0435\u00bb: \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u0435 */\n@keyframes tmUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n@keyframes tmChip{0%,22%,100%{background:rgba(255,255,255,.08);transform:none}9%{background:rgba(255,255,255,.24);transform:translateY(-4px)}}\n@keyframes tmDot{0%,22%,100%{transform:none}9%{transform:scale(1.5)}}\n@keyframes tmSwapA{0%,42%{background:#fff;color:var(--brown);transform:scale(1.03)}50%,92%{background:rgba(255,255,255,.1);color:#fff;transform:scale(.97)}100%{background:#fff;color:var(--brown);transform:scale(1.03)}}\n@keyframes tmSwapB{0%,42%{background:rgba(255,255,255,.1);color:#fff;transform:scale(.97)}50%,92%{background:#fff;color:var(--brown);transform:scale(1.03)}100%{background:rgba(255,255,255,.1);color:#fff;transform:scale(.97)}}\n.tmsk span{animation:tmChip2 2.4s ease-in-out calc(.6s + var(--k)*.6s) infinite}\n.tmsk span i{animation:tmDot2 2.4s ease-in-out calc(.6s + var(--k)*.6s) infinite}\n.tmab div{animation:tmUp .5s cubic-bezier(.2,.8,.2,1) both}\n.tmab div:nth-child(1){animation-delay:.15s}.tmab div:nth-child(2){animation-delay:.3s}.tmab div:nth-child(3){animation-delay:.45s}\n.tmanim{animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .6s both}\n.tmanim .pzb small,.tmanim .pzb.alt small{color:inherit!important;opacity:.72}\n.tmanim .pzb{border:1px solid rgba(255,255,255,.3);transition:none}\n.tmanim .pzb:first-child{animation:tmSwapA 3.2s ease-in-out 1.2s infinite}\n.tmanim .pzb.alt{animation:tmSwapB 3.2s ease-in-out 1.2s infinite}\n@media(prefers-reduced-motion:reduce){.tmsk span,.tmsk span i,.tmab div,.tmanim,.tmanim .pzb{animation:none!important}}\n\n/* \u043a\u043d\u043e\u043f\u043a\u0430 \u00ab\u0412\u0441\u0435 7 \u0443\u043f\u0440\u0430\u0436\u043d\u0435\u043d\u0438\u0439\u00bb \u043d\u0430\u0434 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u043e\u0439 */\n.tl7{display:inline-flex;align-items:center;gap:10px;border:0;border-radius:5px;padding:8px 14px 8px 10px;margin:0 0 clamp(8px,1.6dvh,14px);background:rgba(255,255,255,.75);box-shadow:0 4px 14px rgba(59,24,16,.08);font:inherit;font-size:14px;font-weight:600;color:var(--black);cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}\n.tl7 b{color:var(--orange);font-weight:700}\n.tl7g{display:grid;grid-template-columns:repeat(2,7px);gap:2px}\n.tl7g i{width:7px;height:7px;border-radius:2px;background:var(--brown)}\n.tl7g i:nth-child(2){background:var(--orange)}\n#intro .tl7+*{margin-top:0}\nbody.trial-mode .itask{margin-bottom:clamp(8px,1.8dvh,18px)}\n\n@keyframes tmChip2{0%,30%,100%{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16);transform:none;color:#fff}8%,20%{background:var(--c);border-color:var(--c);transform:translateY(-5px) scale(1.06);color:#fff}}\n@keyframes tmDot2{0%,30%,100%{background:var(--c);transform:none;box-shadow:none}8%,20%{background:#fff;transform:scale(1.4);box-shadow:0 0 0 4px rgba(255,255,255,.25)}}\n.tmab{gap:8px}\n.tmab div{display:block;font-size:15px;line-height:1.3}\n\n/* ===== \u0411\u043e\u043d\u0443\u0441 \u043d\u0435\u0434\u0435\u043b\u0438 ===== */\n.bnc{background:#fff;color:#141414;border-radius:6px;padding:18px 18px 14px;text-align:left;margin-top:4px}\n.bnk{font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--orange)}\n.bnt{font-family:'Unbounded',var(--f,inherit);font-weight:500;text-transform:uppercase;font-size:clamp(1.55rem,7.4vw,2.1rem);line-height:.95;letter-spacing:-.02em;margin:8px 0 12px}\n.bnv{display:grid;grid-template-columns:repeat(3,1fr);border:1.5px solid #141414;margin-bottom:12px}\n.bnv span{display:flex;flex-direction:column;align-items:center;padding:8px 0 6px;border-left:1.5px solid #141414}\n.bnv span:first-child{border-left:0}\n.bnv b{font-family:'Unbounded',inherit;font-size:1.6rem;color:var(--orange);line-height:1}\n.bnv small{font-size:10px;color:#6a6a6a;margin-top:4px}\n.bns{border-top:1.5px solid #141414}\n.bns div{display:flex;gap:10px;align-items:baseline;padding:9px 0;border-bottom:1px solid #e3e3e3;font-size:14px;line-height:1.3}\n.bns em{font-style:normal;font-size:11px;font-weight:800;color:var(--orange);flex:none}\n.bnw{text-align:left;margin-top:14px;padding-left:12px;border-left:3px solid rgba(255,255,255,.35);font-size:13.5px;line-height:1.35;opacity:.9}\n.bnw b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#f0a27c;margin-bottom:4px}\n.bnd{margin-top:16px}\n.bnd .pzb{margin-top:0}\n.bnh{font-size:12px;opacity:.6;margin-top:8px}\n.bnok{font-weight:700;color:#7be3a0;font-size:15px}\n.bnp{font-size:18px;font-weight:700;line-height:1.25;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) both}\n.pmb{margin-top:10px}\n.pmbt{display:block;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}\n.pmbg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}\n.pmbn{border:1px dashed rgba(59,24,16,.25);background:rgba(255,255,255,.35);border-radius:5px;padding:7px 4px;font:inherit;font-size:.78rem;font-weight:700;color:var(--muted);display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer}\n.pmbn small{font-size:.66rem;font-weight:600}\n.pmbn .ic{width:14px;height:14px}\n.pmbn.open{border:0;background:var(--orange);color:#fff;animation:prNudge 2s ease-in-out infinite}\n.pmbn.done{border:0;background:var(--brown);color:#fff}\n.pmbn[disabled]{cursor:default}\n\n/* ===== \u0411\u043e\u043d\u0443\u0441 \u043d\u0435\u0434\u0435\u043b\u0438: \u0441\u0442\u0435\u043a\u043b\u044f\u043d\u043d\u044b\u0439 \u044d\u043a\u0440\u0430\u043d ===== */\n.bnx{position:fixed;inset:0;z-index:70;overflow:hidden;background:radial-gradient(120% 90% at 20% 0%,#2a1f3d 0%,#140f1f 55%,#0c0a12 100%);color:#fff;opacity:0;transition:opacity .35s;display:flex;justify-content:center}\n.bnx.on{opacity:1}\n.bxb{position:absolute;border-radius:50%;filter:blur(60px);opacity:.85;animation:bxFloat 14s ease-in-out infinite alternate}\n.bxb.b1{width:70vw;height:70vw;max-width:420px;max-height:420px;background:#E8642C;left:-18%;top:6%}\n.bxb.b2{width:60vw;height:60vw;max-width:380px;max-height:380px;background:#d6336c;right:-20%;top:38%;animation-duration:17s}\n.bxb.b3{width:55vw;height:55vw;max-width:340px;max-height:340px;background:#6c5ce7;left:10%;bottom:-14%;animation-duration:19s}\n@keyframes bxFloat{0%{transform:translate(0,0) scale(1)}50%{transform:translate(8%,-6%) scale(1.12)}100%{transform:translate(-6%,8%) scale(.95)}}\n.bxw{position:relative;z-index:1;width:100%;max-width:480px;height:100%;box-sizing:border-box;padding:max(16px,env(safe-area-inset-top)) 18px max(18px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:clamp(8px,1.5dvh,14px)}\n.bxg{background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 10px 30px rgba(0,0,0,.25);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border-radius:18px}\n.bxh{display:flex;justify-content:space-between;align-items:center}\n.bxk{padding:8px 14px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}\n.bxx{width:38px;height:38px;border-radius:50%;color:#fff;font:inherit;font-size:14px;cursor:pointer;padding:0}\n.bxtag{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.6);margin-top:clamp(2px,1dvh,10px)}\n.bxt{font-family:'Unbounded',inherit;font-weight:500;text-transform:uppercase;font-size:clamp(2rem,min(10vw,6dvh),3rem);line-height:.95;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.25);animation:tmUp .6s cubic-bezier(.2,.8,.2,1) .1s both}\n.bxv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.bxv span{display:flex;flex-direction:column;align-items:center;padding:clamp(6px,1.2dvh,12px) 0;border-radius:16px;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) calc(.25s + var(--i)*.08s) both}\n.bxv b{font-family:'Unbounded',inherit;font-size:clamp(1.4rem,4dvh,2rem);line-height:1}\n.bxv small{font-size:10px;opacity:.7;margin-top:4px}\n.bxs{display:flex;flex-direction:column;gap:8px}\n.bxs div{display:flex;gap:12px;align-items:center;padding:clamp(8px,1.4dvh,13px) 14px;border-radius:16px;font-size:clamp(.85rem,2dvh,.98rem);line-height:1.25;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) calc(.4s + var(--i)*.1s) both}\n.bxs em{flex:none;font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;background:rgba(255,255,255,.9);color:#1a1424}\n.bxy{padding:clamp(10px,1.6dvh,14px) 16px;font-size:clamp(.8rem,1.9dvh,.92rem);line-height:1.35;color:rgba(255,255,255,.88);animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .75s both}\n.bxy b{display:block;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:#ffc7a8;margin-bottom:4px}\n.bxd{margin-top:auto}\n.bxgo{width:100%;border:0;border-radius:20px;padding:clamp(14px,2.2dvh,18px);font:inherit;font-size:17px;font-weight:700;color:#1a1424;background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.75));box-shadow:0 10px 30px rgba(0,0,0,.3),inset 0 1px 0 #fff;cursor:pointer;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .9s both}\n.bxok,.bxp{padding:16px;text-align:center;font-weight:700;font-size:17px;line-height:1.25}\n.bxp{animation:tmUp .5s cubic-bezier(.2,.8,.2,1) both}\n@media(prefers-reduced-motion:reduce){.bxb,.bnx *{animation:none!important}}\n\n/* \u0431\u043e\u043d\u0443\u0441: \u043a\u043e\u0440\u043e\u0442\u043a\u0438\u0439 \u0432\u0438\u0434 \u0438 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 */\n.bxb.b1{background:var(--c1)}.bxb.b2{background:var(--c2)}.bxb.b3{background:color-mix(in srgb,var(--c1) 50%,var(--c2))}\n.bxr{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#ffd9c4;margin-top:-4px}\n.bxvis{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}\n.bxdo{padding:14px 16px;font-size:clamp(.95rem,2.3dvh,1.1rem);font-weight:600;line-height:1.3;text-align:center;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .5s both}\n.bxwhy{text-align:center;font-size:13px;color:rgba(255,255,255,.7);animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .65s both}\n.vsub{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.75)}\n@keyframes vPop{0%{opacity:0;transform:scale(.6)}70%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:none}}\n@keyframes vBeat{0%,70%,100%{transform:none}35%{transform:translateY(-8px) scale(1.06)}}\n.vcl{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(100%,320px)}\n.vcl span{display:flex;flex-direction:column;align-items:center;padding:12px 0 10px;animation:vPop .5s cubic-bezier(.3,1.3,.5,1) calc(.2s + var(--i)*.08s) both,vBeat 2.4s ease-in-out calc(1.2s + var(--i)*.4s) infinite}\n.vcl b{font-family:'Unbounded',inherit;font-size:clamp(1.5rem,4.5dvh,2.2rem);line-height:1}\n.vcl small{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-top:6px;color:#ffd9c4}\n.vlt{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:min(100%,330px)}\n.vlt span{aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;animation:vPop .5s cubic-bezier(.3,1.3,.5,1) calc(.2s + var(--i)*.12s) both,vBeat 2.4s ease-in-out calc(1.2s + var(--i)*.6s) infinite}\n.vlt b{font-family:'Unbounded',inherit;font-size:clamp(2.4rem,8dvh,3.6rem);line-height:1}\n.vlt small{font-size:11px;opacity:.75;margin-top:6px}\n.vhd{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(100%,330px)}\n.vhd span{aspect-ratio:.85;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;animation:vPop .5s cubic-bezier(.3,1.3,.5,1) calc(.2s + var(--i)*.15s) both}\n.vhd svg{width:62%}.vhd small{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#ffd9c4}\n.vhd span:first-child svg{animation:vSpin 6s linear infinite}.vhd span:last-child svg{animation:vSpin 6s linear infinite reverse}\n@keyframes vSpin{to{transform:rotate(360deg)}}\n.vpl{width:min(60vw,220px);aspect-ratio:.86;display:grid;place-items:center;animation:vPop .6s cubic-bezier(.3,1.3,.5,1) .2s both}\n.vpl svg{width:72%}\n.vpl text{animation:vBlink 2.2s ease-in-out infinite}\n@keyframes vBlink{0%,100%{opacity:1}50%{opacity:.25}}\n.vrl{display:flex;align-items:center;gap:14px}\n.vrl span{width:clamp(90px,15dvh,130px);aspect-ratio:1;display:grid;place-items:center;animation:vPop .5s cubic-bezier(.3,1.3,.5,1) calc(.2s + var(--i)*.15s) both,vBeat 2.4s ease-in-out calc(1.2s + var(--i)*1.2s) infinite}\n.vrl .ic{width:48%;height:48%}.vrl>b{font-size:2rem;font-weight:300}\n.vpt{display:flex;align-items:center;gap:12px;animation:vPop .6s cubic-bezier(.3,1.3,.5,1) .2s both}\n.vpt>span:first-child{display:flex;gap:4px;padding:14px 16px;border-radius:12px}\n.vpt b{font-family:'Unbounded',inherit;font-size:clamp(1.6rem,5dvh,2.3rem);width:1.1em;text-align:center}\n.vpt>i{font-style:normal;font-size:1.8rem;animation:prNudge 1.6s ease-in-out infinite}\n.vten{font-family:'Unbounded',inherit;font-size:clamp(1.6rem,5dvh,2.3rem);padding:14px 18px;border-radius:12px;color:#ffd9c4}\n.vnr span{position:relative;width:clamp(130px,22dvh,190px);aspect-ratio:1;display:grid;place-items:center;animation:vPop .6s cubic-bezier(.3,1.3,.5,1) .2s both}\n.vnr b{font-family:'Unbounded',inherit;font-size:clamp(4rem,13dvh,6.5rem);line-height:1}\n.vnr i{position:absolute;left:12%;right:12%;top:50%;height:7px;border-radius:4px;background:#ff8a7a;transform:rotate(-38deg) scaleX(0);transform-origin:left;animation:vStrike .5s ease-out .8s forwards}\n@keyframes vStrike{to{transform:rotate(-38deg) scaleX(1)}}\n.vey{display:flex;align-items:center;gap:12px}\n.vey span{width:clamp(100px,16dvh,140px);aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;animation:vPop .5s cubic-bezier(.3,1.3,.5,1) calc(.2s + var(--i)*.2s) both}\n.vey .ic,.vey svg{width:46%;height:auto}.vey small{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#ffd9c4}\n.vey>i{font-style:normal;font-size:1.8rem;animation:prNudge 1.6s ease-in-out infinite}\n.vwt{width:min(58vw,210px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;animation:vPop .6s cubic-bezier(.3,1.3,.5,1) .2s both}\n.vwt svg{width:82%}.vwa{animation:vArc 3s ease-in-out infinite alternate}\n@keyframes vArc{from{stroke-dashoffset:276}to{stroke-dashoffset:20}}\n.vsn{position:relative;width:min(62vw,230px);aspect-ratio:1;display:grid;place-items:center}\n.vsn i{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(255,255,255,.6);animation:vWave 2.8s ease-out calc(var(--i)*.7s) infinite;opacity:0}\n@keyframes vWave{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1);opacity:0}}\n.vsn span{position:relative;width:42%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-family:'Unbounded',inherit;font-size:1.3rem}\n\n/* \u0441\u0442\u0435\u043a\u043b\u044f\u043d\u043d\u044b\u0435 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b */\n.vgo{display:grid;place-items:center;filter:drop-shadow(0 14px 24px rgba(0,0,0,.35));animation:vPop .6s cubic-bezier(.3,1.3,.5,1) .15s both}\n.vgo .gls{width:clamp(90px,16dvh,140px);height:auto;animation:vFloat 3.6s ease-in-out infinite}\n@keyframes vFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}\n.vbig .gls{width:clamp(130px,25dvh,210px)}\n.vpalm{position:relative}\n.vpalm b{position:absolute;left:50%;top:66%;transform:translate(-50%,-50%);font-family:'Unbounded',inherit;font-size:clamp(1.8rem,5dvh,2.6rem);color:#ffd2b8;text-shadow:0 0 18px rgba(255,140,90,.8);animation:vBlink 2.2s ease-in-out infinite}\n.vgs .gls{width:clamp(80px,12dvh,120px)}\n.vcar .gls{width:clamp(130px,22dvh,190px)}\n.vcl2{width:min(100%,290px);gap:8px}.vcl2 span{padding:8px 0 6px}.vcl2 b{font-size:clamp(1.2rem,3.4dvh,1.7rem)}\n.vhd2{width:min(100%,260px)}.vhd2 span{aspect-ratio:1.1}\n.vrl .vgo{width:auto;aspect-ratio:auto;background:none;border:0}\n.vrl .vgo .gls{width:clamp(90px,15dvh,130px)}\n.vey .vgo{background:none;border:0}.vey .vgo .gls{width:clamp(90px,14dvh,120px)}\n.vey span.bxg{width:clamp(96px,15dvh,130px)}\n.vsn .vear{position:relative;width:auto;height:auto;background:none;border:0;border-radius:0}\n.vsn .vear .gls{width:clamp(70px,11dvh,100px)}\n.vstr{stroke-dasharray:100;stroke-dashoffset:100;animation:vDraw .6s ease-out .9s forwards}\n@keyframes vDraw{to{stroke-dashoffset:0}}\n.bxoff{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:-2px;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .2s both}\n.bxoff .bxg{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border-radius:99px;font-size:12px;font-weight:700}\n.bxoff .bxg i{width:8px;height:8px;border-radius:50%;background:#7be3a0;box-shadow:0 0 10px #7be3a0;animation:vBlink 1.8s ease-in-out infinite}\n.bxoff .bxr{margin:0}\n\n/* \u0431\u043e\u043d\u0443\u0441: \u043f\u0440\u044f\u043c\u044b\u0435 \u0443\u0433\u043b\u044b, \u043e\u0434\u0438\u043d \u0446\u0432\u0435\u0442, \u043a\u0440\u0443\u043f\u043d\u0430\u044f \u043f\u043b\u0430\u0448\u043a\u0430 */\n.bnx .bxg,.bnx .bxgo,.bnx .bxx,.bnx .bxk,.vpt>span,.vten,.vwt,.vsn span,.vhd span,.vlt span,.vcl span,.vey span{border-radius:5px!important}\n.bnx .bxs em{border-radius:5px}\n.bxb.b2,.bxb.b3{background:var(--c1)!important}\n.bxb.b1{opacity:.9}.bxb.b2{opacity:.55}.bxb.b3{opacity:.35}\n.bxoff2{display:flex;align-items:center;gap:10px;padding:12px 14px;font-size:clamp(1rem,2.4dvh,1.15rem);font-weight:800;letter-spacing:.01em;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .05s both}\n.bxoff2{white-space:nowrap;font-size:clamp(.92rem,4.2vw,1.12rem)!important}\n@media(max-height:720px){.bnx .bxt{font-size:clamp(1.7rem,8.5vw,2.4rem)}.vgo .gls{width:clamp(70px,12dvh,110px)}.vbig .gls{width:clamp(100px,19dvh,160px)}.vcar .gls{width:clamp(110px,18dvh,160px)}.vcl2 span{padding:5px 0 4px}.vcl2 b{font-size:1.15rem}.vcl2 small{margin-top:3px}.vsn{width:min(48vw,170px)}.vwt{width:min(46vw,170px)}.vlt span{aspect-ratio:1.15}.bxw{gap:8px}.bxoff2{padding:9px 12px}}\n.bxoff2 i{flex:none;width:10px;height:10px;border-radius:2px;background:#7be3a0;box-shadow:0 0 12px #7be3a0;animation:vBlink 1.8s ease-in-out infinite}\n.bxk{font-size:11px}\n.bxvis{flex:none;justify-content:flex-start;margin-top:4px}\n.bxt{margin-top:2px}\n.bxdo{margin-top:6px}\n\n/* ===== \u0411\u043e\u043d\u0443\u0441: \u0441\u043f\u043e\u043a\u043e\u0439\u043d\u044b\u0439 \u0432\u0438\u0434, \u0432\u0441\u0451 \u0432\u043d\u0438\u0437\u0443 ===== */\n.bn2{background:#0e0b12}\n.bn2 .bxblob{position:absolute;left:var(--bx);top:var(--by);width:150vmax;height:150vmax;max-width:none;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,var(--c1) 0%,color-mix(in srgb,var(--c1) 55%,transparent) 28%,transparent 62%);opacity:.75;filter:blur(30px);animation:bxDrift 18s ease-in-out infinite alternate}\n@keyframes bxDrift{from{transform:translate(-50%,-50%) scale(1)}to{transform:translate(-44%,-56%) scale(1.12)}}\n.bxw2{position:relative;z-index:1;width:100%;max-width:480px;height:100%;box-sizing:border-box;padding:max(14px,env(safe-area-inset-top)) 22px max(18px,env(safe-area-inset-bottom));display:flex;flex-direction:column}\n.bxtop{display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.55)}\n.bn2 .bxx{width:36px;height:36px;border-radius:5px;color:#fff;font:inherit;font-size:13px;cursor:pointer;padding:0}\n.bxobj{flex:1;min-height:0;display:grid;place-items:center;filter:drop-shadow(0 18px 30px rgba(0,0,0,.35));animation:vPop .7s cubic-bezier(.3,1.3,.5,1) .1s both}\n.bxobj .gls{width:clamp(110px,22dvh,200px);height:auto;animation:vFloat 4s ease-in-out infinite}\n.go2{display:flex;gap:18px;align-items:center}.go2 .gls{width:clamp(80px,15dvh,130px)!important}\n.go2 .gls:nth-child(2){animation-delay:-2s}\n.vpalm{position:relative}.vpalm b{position:absolute;left:50%;top:66%;transform:translate(-50%,-50%);font-family:'Unbounded',inherit;font-size:clamp(1.8rem,5dvh,2.6rem);color:#ffd2b8;text-shadow:0 0 18px rgba(255,140,90,.8);animation:vBlink 2.2s ease-in-out infinite}\n.vwatch{position:relative}.vwatch b{position:absolute;left:50%;top:70%;transform:translate(-50%,-50%);font-size:clamp(1.1rem,3dvh,1.5rem);font-weight:700;color:#fff;letter-spacing:.02em}\n.vhand{transform-origin:60px 72px;animation:vTick 6s linear infinite}@keyframes vTick{to{transform:rotate(360deg)}}\n.vsn2{position:relative;display:grid;place-items:center}.vsn2 i{position:absolute;width:clamp(150px,28dvh,240px);aspect-ratio:1;border-radius:50%;border:1.5px solid rgba(255,255,255,.5);animation:vWave 3s ease-out calc(var(--i)*1s) infinite;opacity:0}\n.vsn2 .gls{width:clamp(70px,13dvh,110px)!important}\n.bxbot{display:flex;flex-direction:column;gap:clamp(6px,1.2dvh,10px)}\n.bxbot>*{animation:tmUp .5s cubic-bezier(.2,.8,.2,1) both}\n.bxbot>*:nth-child(2){animation-delay:.08s}.bxbot>*:nth-child(3){animation-delay:.14s}.bxbot>*:nth-child(4){animation-delay:.2s}.bxbot>*:nth-child(5){animation-delay:.26s}.bxbot>*:nth-child(6){animation-delay:.32s}.bxbot>*:nth-child(7){animation-delay:.38s}\n.bxoff3{display:flex;align-items:center;gap:10px;white-space:nowrap;font-size:clamp(.9rem,4.1vw,1.15rem);font-weight:700;color:#fff}\n.bxoff3 i{flex:none;width:9px;height:9px;border-radius:2px;background:#7be3a0;box-shadow:0 0 12px #7be3a0;animation:vBlink 1.8s ease-in-out infinite}\n.bxt2{font-weight:300;font-size:clamp(2.4rem,min(12vw,7dvh),3.6rem);line-height:.98;letter-spacing:-.03em;color:#fff}\n.tx-sm{font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:rgba(255,255,255,.6)}\n.tx-rep{color:#ffd2b8}\n.tx-row{display:flex;flex-wrap:nowrap;gap:6px 16px;font-size:12px;color:rgba(255,255,255,.65);text-transform:uppercase;letter-spacing:.04em}\n.tx-row span{display:flex;align-items:baseline;gap:5px;animation:vBeat 2.4s ease-in-out calc(1s + var(--i)*.4s) infinite}\n.tx-row b{font-size:1.3rem;font-weight:300;color:#fff;letter-spacing:0}\n.tx-let{display:flex;gap:22px}\n.tx-let b{font-family:'Unbounded',inherit;font-weight:500;font-size:clamp(2.4rem,7dvh,3.4rem);line-height:1;color:#fff;animation:vBeat 2.4s ease-in-out calc(.8s + var(--i)*.6s) infinite}\n.tx-plate{font-family:'Unbounded',inherit;font-size:clamp(1.6rem,4.6dvh,2.2rem);color:#fff;letter-spacing:.02em}\n.tx-plate i{font-style:normal;color:rgba(255,255,255,.55);margin:0 6px}\n.bxdo2{font-size:clamp(1rem,2.4dvh,1.12rem);line-height:1.3;color:#fff;margin-top:4px}\n.bxwhy2{font-size:13px;line-height:1.35;color:rgba(255,255,255,.55)}\n.bn2 .bxd{margin-top:clamp(6px,1.4dvh,12px)}\n.bxgo2{width:100%;display:flex;justify-content:center;align-items:center;gap:12px;border-radius:5px;padding:clamp(14px,2.2dvh,18px);font:inherit;font-size:clamp(1.3rem,3.4dvh,1.7rem);font-weight:400;letter-spacing:.02em;text-transform:uppercase;color:#fff;cursor:pointer}\n.bxgo2 span{width:34px;height:34px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-size:18px;font-weight:700}\n.bn2 .bxok,.bn2 .bxp{border-radius:5px}\n@media(max-height:700px){.bxobj .gls{width:clamp(90px,17dvh,150px)}.bxt2{font-size:clamp(2rem,10vw,2.8rem)}}\n\n/* ===== \u0411\u043e\u043d\u0443\u0441: \u043c\u0430\u043a\u0435\u0442 \u0410\u043d\u043d\u044b ===== */\n.bn3{background:radial-gradient(130% 75% at 50% 0%,color-mix(in srgb,var(--c) 78%,#fff 22%) 0%,var(--c) 38%,color-mix(in srgb,var(--c) 45%,#000) 78%,color-mix(in srgb,var(--c) 18%,#000) 100%)}\n.b3w{position:relative;z-index:1;width:100%;max-width:480px;height:100%;box-sizing:border-box;padding:max(14px,env(safe-area-inset-top)) 22px max(18px,env(safe-area-inset-bottom));display:flex;flex-direction:column;text-align:center}\n.b3top{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.75)}\n.bn3 .bxx{width:36px;height:36px;border-radius:5px;color:#fff;font:inherit;font-size:13px;cursor:pointer;padding:0}\n.b3mid{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2.4dvh,22px)}\n.b3off{display:flex;align-items:center;gap:12px;font-size:clamp(1.5rem,7.4vw,2.1rem);font-weight:400;color:#fff;letter-spacing:-.01em;white-space:nowrap;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .05s both}\n.b3off i{flex:none;width:clamp(14px,3.6vw,18px);aspect-ratio:1;border-radius:50%;background:linear-gradient(135deg,#7be3a0,#5aa8ff);box-shadow:0 0 14px rgba(123,227,160,.7);animation:vBlink 2s ease-in-out infinite}\n.b3obj{display:flex;gap:clamp(18px,6vw,34px);align-items:center;justify-content:center;filter:drop-shadow(0 16px 28px rgba(0,0,0,.3));animation:vPop .7s cubic-bezier(.3,1.3,.5,1) .15s both}\n.b3obj .gls{width:clamp(110px,22dvh,190px);height:auto;animation:vFloat 4s ease-in-out infinite}\n.b3obj .gls+.gls{width:clamp(90px,17dvh,150px);animation-delay:-2s}\n.b3let{display:flex;gap:clamp(18px,6vw,30px)}\n.b3let b{font-family:'Unbounded',inherit;font-weight:500;font-size:clamp(3rem,10dvh,4.6rem);line-height:1;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.25);animation:vBeat 2.4s ease-in-out infinite}\n.b3let b:nth-child(2){animation-delay:.6s}.b3let b:nth-child(3){animation-delay:1.2s}\n.b3lbl{display:flex;justify-content:center;gap:clamp(30px,12vw,60px);font-size:clamp(.95rem,4.2vw,1.1rem);line-height:1.15;color:#fff;animation:tmUp .5s cubic-bezier(.2,.8,.2,1) .3s both}\n.b3lbl.two span{width:8ch}\n.b3lbl:not(.two){font-family:'Unbounded',inherit;font-size:clamp(1.4rem,6vw,1.9rem);letter-spacing:.04em}\n.b3txt{display:flex;flex-direction:column;align-items:center;gap:6px;padding:clamp(8px,2dvh,22px) 0 clamp(14px,3dvh,30px)}\n.b3txt>*{animation:tmUp .5s cubic-bezier(.2,.8,.2,1) both}\n.b3tm{font-size:13px;color:rgba(255,255,255,.85);animation-delay:.35s}\n.b3a{font-size:clamp(1.7rem,8vw,2.3rem);font-weight:400;line-height:1.05;letter-spacing:-.02em;color:#fff;animation-delay:.42s}\n.b3d{font-size:clamp(.92rem,4vw,1.05rem);line-height:1.35;color:rgba(255,255,255,.62);max-width:30ch;animation-delay:.5s}\n.b3btn{margin-top:0}\n.bn3 .bxgo2{background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05))}\n.bn3 .b3mid{flex:none;margin-top:auto}\n.bn3 .b3txt{margin-bottom:auto;padding-bottom:clamp(10px,2dvh,20px)}\n@media(max-height:700px){.b3obj .gls{width:clamp(90px,17dvh,150px)}.b3obj .gls+.gls{width:clamp(76px,14dvh,120px)}.b3off{font-size:clamp(1.3rem,6.5vw,1.8rem)}.b3a{font-size:clamp(1.5rem,7vw,2rem)}}\n\n/* \u0431\u043e\u043d\u0443\u0441: \u0442\u0430\u0439\u043c\u0435\u0440 */\n.b3btn.two{display:grid;grid-template-columns:1fr 1.25fr;gap:10px}\n.b3run{border-radius:5px;padding:clamp(14px,2.2dvh,18px) 8px;font:inherit;font-size:clamp(1rem,2.6dvh,1.2rem);font-weight:600;color:#fff;cursor:pointer;background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.1))}\n.b3btn.two .bxgo2{font-size:clamp(1.1rem,2.9dvh,1.4rem)}\n.b3big{display:flex;flex-direction:column;align-items:center;gap:6px;color:#fff;animation:tmUp .35s cubic-bezier(.2,.8,.2,1) both}\n.b3big em{font-style:normal;font-family:'Unbounded',inherit;font-size:clamp(4rem,14dvh,6.5rem);line-height:1}\n.b3big b{font-weight:300;font-size:clamp(2.6rem,9dvh,4.4rem);line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n.b3big small{font-size:14px;color:rgba(255,255,255,.75)}\n/* ===== \u042d\u043a\u0440\u0430\u043d\u044b \u043f\u0440\u043e\u0431\u043d\u043e\u0433\u043e \u0434\u043e\u0441\u0442\u0443\u043f\u0430 ===== */\n#s-hello,#s-tlist{display:none}\n#s-hello.active,#s-tlist.active{display:flex;flex-direction:column}\n.hlw{display:flex;flex-direction:column;flex:1;min-height:0;padding:clamp(6px,2dvh,28px) 22px clamp(10px,2dvh,22px)}\nbody.hello #promo{display:none}\nbody.hello #s-hello{padding-bottom:0}\n.hlt{height:auto}\n.hlc{display:flex;flex-direction:column;flex:1;min-height:0;justify-content:space-between;gap:clamp(8px,1.8dvh,16px);text-align:left;cursor:pointer;border:0;font:inherit}\n.hlk{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f0a27c}\n.hlh{font-size:clamp(1.4rem,3.6dvh,1.9rem);font-weight:600;line-height:1;letter-spacing:-.03em}\n.hll{display:flex;flex-direction:column;gap:clamp(6px,1.3dvh,12px)}\n.hll>span{display:flex;gap:12px;align-items:flex-start;font-size:clamp(.82rem,1.95dvh,.95rem);line-height:1.25}\n.hll b{flex:none;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--brown);display:grid;place-items:center;font-size:12px;font-weight:800}\n.hlc .go{justify-self:auto;align-self:center}\n.tll{display:flex;flex-direction:column;gap:clamp(5px,1dvh,8px);flex:1;min-height:0;justify-content:center}\n.tli{display:flex;align-items:center;gap:14px;width:100%;padding:clamp(8px,1.5dvh,13px) 16px;border:0;border-radius:5px;background:rgba(255,255,255,.72);box-shadow:0 4px 14px rgba(59,24,16,.06);font:inherit;color:var(--black);text-align:left;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}\n.tli:active{transform:translateY(1px)}\n.tln{flex:none;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:800}\n.tlt{flex:1;display:flex;flex-direction:column;gap:2px}\n.tlt b{font-size:clamp(.95rem,2.2dvh,1.05rem);font-weight:600}\n.tlt small{font-size:.75rem;color:var(--muted)}\n.tla{flex:none;font-size:1.1rem;color:var(--c);font-weight:700}\n.tli.done{background:rgba(255,255,255,.5)}\n.tli.done .tla{width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:13px}\n.tlh{font-size:.85rem;color:var(--muted);text-align:center;margin-top:clamp(8px,1.6dvh,14px);line-height:1.3}\n#tlw .brgo{margin-top:clamp(8px,1.6dvh,14px)}\n#s-tlist .ititle.tlti{font-size:clamp(1.7rem,min(8.4vw,4.6dvh),2.6rem);line-height:1;margin-bottom:clamp(10px,2dvh,18px)}\n.tll{justify-content:flex-start;flex:none}\n#tlw .tlh,#tlw .brgo{margin-top:auto}\n#tlw .tll+*{margin-top:max(10px,auto)}\n@media(max-height:660px){.tli{padding:5px 14px}.tlt small{font-size:.7rem}}\n.tli{padding:clamp(6px,1.25dvh,12px) 14px}\n.tlv{flex:none;width:52px;height:52px;border-radius:5px;background:#fff;overflow:hidden;position:relative;box-shadow:0 0 0 1px rgba(59,24,16,.1)}\n.tpv{position:absolute;left:50%;top:50%;width:190px;height:190px;padding:8px;transform:translate(-50%,-50%) scale(.274);pointer-events:none;background:transparent;filter:invert(1) hue-rotate(180deg) saturate(1.3)}\n.tpv .psg span{color:rgba(255,255,255,.85)!important}\n.tpv .pwd span:not(.nw){color:rgba(255,255,255,.85)}\n.tpv *{animation:none!important;transition:none!important}\n@media(max-height:780px){.tli{padding:5px 12px}.tlv{width:44px;height:44px}.tpv{transform:translate(-50%,-50%) scale(.232)}}\n@media(max-height:660px){.tlv{width:40px;height:40px}.tpv{transform:translate(-50%,-50%) scale(.211)}.tll{gap:4px}}\n/* ===== Tilda: \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u044b\u0435 \u043e\u0431\u0451\u0440\u0442\u043a\u0438, \u0447\u0442\u043e\u0431\u044b \u0431\u044b\u043b \u0432\u0438\u0434\u0435\u043d \u0444\u043e\u043d \u0442\u0440\u0435\u043d\u0430\u0436\u0451\u0440\u0430 ===== */\n#allrecords,.t-records,.t-rec,.t123,.t-container,.t-container_100,.t-width{background:transparent!important}\n/* ===== \u041f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u043d\u0430 \u0432\u0435\u0441\u044c \u044d\u043a\u0440\u0430\u043d, \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0435 \u043f\u0440\u043e\u043a\u0440\u0443\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f ===== */\nhtml,body{height:100%;overflow:hidden;overscroll-behavior:none}\nbody{min-height:0!important}\n#app{position:fixed;top:0;bottom:0;left:0;right:0;margin:0 auto;width:100%;max-width:480px;height:100vh;height:100dvh;min-height:0!important;overflow:hidden;z-index:1}\n.hd{padding-top:max(clamp(10px,2.2dvh,22px),env(safe-area-inset-top))}\n.screen.active{min-height:0;overflow:hidden}\nbody:not(.paid) .screen{padding-bottom:calc(84px + env(safe-area-inset-bottom))}\nbody.ingame .screen{padding-bottom:0}\n#s-map.active,#s-brain.active{overflow-y:auto;-webkit-overflow-scrolling:touch}\n.pzs{max-height:100dvh;overflow-y:auto}\n/* \u0441\u0442\u0430\u0440\u0442\u043e\u0432\u044b\u0439 \u044d\u043a\u0440\u0430\u043d \u0443\u043f\u0440\u0430\u0436\u043d\u0435\u043d\u0438\u044f */\n.intro{padding-top:clamp(6px,2dvh,28px)}\n.eyebrow{margin-bottom:clamp(6px,1.4dvh,14px)}\n.ititle{font-size:clamp(2.3rem,min(17vw,7.6dvh),5rem);margin-bottom:clamp(8px,1.8dvh,18px)}\n.ititle.lt{font-size:clamp(2rem,min(13vw,6dvh),4rem)}\n.itask{margin-bottom:clamp(12px,2.6dvh,26px)}\n#s-intro .btns{flex:1;min-height:0}\n#s-intro .start{flex:1;min-height:0;grid-template-rows:auto minmax(0,1fr) auto auto;row-gap:clamp(10px,2.2dvh,22px);padding:clamp(12px,1.8dvh,18px) 20px clamp(14px,2.2dvh,22px)}\n#s-intro .pv{height:auto;min-height:0;padding:10px 14px}\n.go{font-size:clamp(2rem,min(11vw,5.6dvh),3.2rem)}\n.about{display:flex;gap:18px;margin:clamp(8px,1.6dvh,18px) 22px clamp(8px,1.6dvh,18px);padding-top:4px}\n.about details.ab{flex:1;padding:4px 0}\n.about details.ab>:not(summary){display:none}\n.about details.ab summary{font-size:.9rem;min-height:36px}\n.abtags{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:16px}\n.abtags span{font-size:12px;font-weight:600;padding:6px 11px;border-radius:5px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06)}\n/* \u0438\u0433\u0440\u0430 \u0438 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 */\n.game{min-height:0!important;padding-top:clamp(10px,2.6dvh,26px)}\n.gtop{padding-top:clamp(8px,2.4dvh,24px)}\n.cbar{padding-top:clamp(8px,1.6dvh,16px)}\n.res{min-height:0;flex:1}\n.rn{font-size:clamp(4rem,min(26vw,12dvh),7rem)}\n#stage .ng{max-width:min(330px,36dvh)}\n#s-game .game{padding-bottom:clamp(10px,3dvh,28px)}\n@media(max-height:760px){.ititle{font-size:clamp(2.2rem,min(15vw,6.3dvh),5rem)}.ititle.lt{font-size:clamp(1.9rem,min(12vw,5.4dvh),4rem)}#s-intro .ln{display:none}.about{margin-top:6px;margin-bottom:2px;padding-top:0}.about details.ab summary{min-height:30px}.go{font-size:clamp(1.9rem,5dvh,3.2rem)}}\n@media(max-height:660px){.hd{padding-top:8px}.gtop{padding-top:4px}.cbar{padding-bottom:8px}#s-game .game{padding-top:8px}}\n#stage .tl3{width:min(118px,13dvh);padding:min(16px,2dvh);gap:min(14px,1.7dvh);border-radius:min(30px,4dvh)}\n/* \u044d\u043a\u0440\u0430\u043d \u00ab\u041e \u0442\u0440\u0435\u043d\u0430\u0436\u0451\u0440\u0435\u00bb */\n.tmab{text-align:left;margin-top:18px;display:flex;flex-direction:column;gap:10px}\n.tmab div{display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.25}\n.tmab b{flex:none;width:28px;height:28px;border-radius:50%;background:#fff;color:#3b1810;display:grid;place-items:center;font-size:13px;font-weight:800}\n.tmsk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:16px}\n.tmsk span{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 2px 9px;border-radius:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:700}\n.tmsk i{width:11px;height:11px;border-radius:50%;background:var(--c)}\n.tmpay{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}\n.tmpay .pzb{margin-top:0;padding:13px 8px}\n.tmpay .pzb small{color:#7a6f6a;font-weight:600}\n.tmpay .pzb.alt{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.3)}\n.tmpay .pzb.alt small{color:rgba(255,255,255,.7)}\n\n\n#dema-ob{position:fixed;inset:0;z-index:9000;overflow:hidden;background:#e9e8ea;color:#111;font-family:Manrope,system-ui,sans-serif;display:flex;flex-direction:column;padding:max(18px,env(safe-area-inset-top)) 20px 0;box-sizing:border-box;transition:opacity .45s}\n#dema-ob.out{opacity:0;pointer-events:none}\n#dema-ob *{box-sizing:border-box}\n#dema-ob .obbg{position:absolute;inset:0;background:linear-gradient(#dfe1e7 0%,#dcdde3 45%,#ecd3b8 62%,#f5ad3a 78%,#f2552a 100%);opacity:0}#dema-ob .obbg::after{content:'';position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(rgba(255,160,40,0),rgba(250,165,35,.55) 35%,rgba(248,120,40,.85) 70%,#f2552a)}#dema-ob .obbg img{position:absolute;max-width:none;display:block;-webkit-mask-image:linear-gradient(transparent,#000 9%),linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(transparent,#000 9%),linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-composite:intersect;transform:scale(1.06);transform-origin:50% 30%}\n#dema-ob.anim .obbg{opacity:1;transition:opacity 1s}#dema-ob.anim .obbg img{transform:none;transition:transform 2.6s cubic-bezier(.2,.8,.2,1)}\n#dema-ob[data-k=\"1\"] .obbg{background-position:35% 60%;transform:scale(1.06)}\n#dema-ob[data-k=\"2\"] .obbg{background-position:center 75%;transform:scale(1.12)}\n#dema-ob>*:not(.obbg){position:relative}\n#dema-ob .obtop{letter-spacing:0!important;display:flex!important;flex-wrap:nowrap;justify-content:space-between;align-items:flex-start;gap:10px;font-size:11px;line-height:1.25}\n#dema-ob .obsk{display:flex;gap:clamp(8px,3vw,14px);font-size:clamp(9.5px,2.8vw,11px)}#dema-ob .obsk span{color:rgba(0,0,0,.42)}#dema-ob .obsk b{display:block;font-weight:500;color:#111}\n#dema-ob .oblg{display:flex;flex:none;align-items:center}#dema-ob .oblg img{height:22px!important;width:auto!important;display:block!important}\n#dema-ob .obhd{margin-top:clamp(28px,6vh,60px)}\n#dema-ob .obt{overflow:hidden;font-weight:400;font-size:clamp(44px,14.5vw,72px);line-height:.98;letter-spacing:-.035em}\n#dema-ob .obm{display:inline-block;white-space:nowrap;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}\n#dema-ob .obm>span{display:inline-block;transform:translateY(105%)}\n#dema-ob.anim .rn .obm>span{animation:obUp .9s cubic-bezier(.2,.85,.2,1) var(--d,0s) both}\n#dema-ob .obsub{letter-spacing:0!important;margin-top:14px;font-size:13px;line-height:1.3;max-width:210px}\n#dema-ob .obh{display:inline-block;opacity:0}\n#dema-ob.anim .obh,#dema-ob.anim .rn .obh{animation:obFade .7s cubic-bezier(.2,.8,.2,1) var(--d,0s) both}\n#dema-ob .obft{margin-top:auto}\n#dema-ob .obl{letter-spacing:0!important;text-align:center;font-size:clamp(17px,5.2vw,22px);line-height:1.2;margin:0 0 14px;color:#111}#dema-ob .obl small{display:block;font-size:.7em;margin-top:5px;color:#2a160c}\n#dema-ob .obc{display:block;width:calc(100% + 40px);margin:0 -20px;border:0;border-radius:16px 16px 0 0;box-shadow:0 -8px 30px rgba(60,20,5,.18);background:rgba(74,30,12,.86);color:#fff;padding:16px 22px max(22px,calc(env(safe-area-inset-bottom) + 14px));text-align:left;font:inherit;cursor:pointer;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;transform:translateY(30px);position:relative;overflow:hidden}\n#dema-ob.anim .obc{animation:obCard 1s cubic-bezier(.2,.8,.2,1) .5s both}\n#dema-ob .obc::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);transform:translateX(-140%) skewX(-18deg)}\n#dema-ob.anim .obc::after{animation:obShine 1.4s ease-in-out 1.6s both}\n#dema-ob .obrow{display:flex;justify-content:center;align-items:flex-start;gap:12px}\n#dema-ob .obdt{display:flex;align-items:center;gap:5px}#dema-ob .obdt i{width:12px;height:12px;border-radius:50%;border:1.5px solid #fff;transition:background .3s}#dema-ob .obdt i.on{background:#fff}\n#dema-ob .obdt em{font-style:normal;font-size:11px;margin-left:5px;opacity:.85}\n#dema-ob .obn{font-size:12px;line-height:1.2;text-align:center;opacity:.8;letter-spacing:.02em}\n#dema-ob .obb{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;font-size:clamp(34px,11vw,46px);font-weight:400;letter-spacing:-.01em;text-transform:uppercase}\n#dema-ob .oba{width:.95em;height:.95em;border-radius:50%;background:#fff;color:rgb(74,30,12);display:inline-flex;align-items:center;justify-content:center}#dema-ob .oba svg{width:62%;height:62%}\n#dema-ob.anim .oba{animation:obPulse 2.2s ease-in-out 2.4s infinite}\n#dema-ob .obbar{display:block;height:6px;border-radius:5px;background:rgba(255,255,255,.22);overflow:hidden;margin:0 auto;width:78%}#dema-ob .obbar i{display:block;height:100%;background:rgba(255,255,255,.75);transition:width .6s cubic-bezier(.2,.8,.2,1)}\n@keyframes obUp{from{transform:translateY(105%)}to{transform:none}}\n@keyframes obFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes obCard{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}\n@keyframes obShine{to{transform:translateX(420%) skewX(-18deg)}}\n@keyframes obPulse{0%,100%{transform:none}50%{transform:translateX(4px)}}\n@media(max-height:640px){#dema-ob .obhd{margin-top:18px}#dema-ob .obt{font-size:44px}#dema-ob .obb{margin:8px 0 10px}}\n@media(prefers-reduced-motion:reduce){#dema-ob *{animation:none!important}#dema-ob .obh,#dema-ob .obc,#dema-ob .obbg{opacity:1!important;transform:none!important}#dema-ob .obm>span{transform:none!important}}\n\n\n/* \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044f \u0441\u043f\u0438\u0441\u043a\u0430 \u043f\u0440\u043e\u0431\u043d\u044b\u0445 \u0443\u043f\u0440\u0430\u0436\u043d\u0435\u043d\u0438\u0439 */\n#s-tlist .tli{position:relative;overflow:hidden}\n#s-tlist.active .tlti{animation:tlRise .7s cubic-bezier(.2,.85,.2,1) both}\n#s-tlist.active .daytag{animation:tlFade .6s ease both}\n#s-tlist.active .tli:nth-child(1){--k:0}#s-tlist.active .tli:nth-child(2){--k:1}#s-tlist.active .tli:nth-child(3){--k:2}#s-tlist.active .tli:nth-child(4){--k:3}#s-tlist.active .tli:nth-child(5){--k:4}#s-tlist.active .tli:nth-child(6){--k:5}#s-tlist.active .tli:nth-child(7){--k:6}\n#s-tlist.active .tli{animation:tlIn .6s cubic-bezier(.2,.85,.2,1) calc(.15s + var(--k)*.07s) both}\n#s-tlist.active .tlv{animation:tlPop .5s cubic-bezier(.3,1.6,.5,1) calc(.35s + var(--k)*.07s) both,tlBreath 3.2s ease-in-out calc(1.2s + var(--k)*.45s) infinite}\n#s-tlist.active .tli:not(.done) .tla{display:inline-block;animation:tlNudge 2.4s ease-in-out calc(1.4s + var(--k)*.3s) infinite}\n#s-tlist .tli::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:30%;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-120%) skewX(-18deg);opacity:0}\n#s-tlist.active .tli:not(.done)::after{animation:tlShine 8s ease-in-out calc(1.8s + var(--k)*1.1s) infinite}\n#s-tlist.active .tlh{animation:tlFade .8s ease .8s both}\nbody:has(#s-tlist.active) #promo .pa{animation:tlPulse 2.2s ease-out 1.5s infinite}\n@keyframes tlIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}\n@keyframes tlRise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}\n@keyframes tlFade{from{opacity:0}to{opacity:1}}\n@keyframes tlPop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}\n@keyframes tlBreath{0%,100%{transform:none}50%{transform:scale(1.07)}}\n@keyframes tlNudge{0%,60%,100%{transform:none}30%{transform:translateX(5px)}}\n@keyframes tlShine{0%{transform:translateX(-120%) skewX(-18deg);opacity:1}12%{transform:translateX(420%) skewX(-18deg);opacity:1}13%,100%{opacity:0}}\n@keyframes tlPulse{0%{box-shadow:0 0 0 0 rgba(226,98,48,.55)}70%{box-shadow:0 0 0 14px rgba(226,98,48,0)}100%{box-shadow:0 0 0 0 rgba(226,98,48,0)}}\n@media(prefers-reduced-motion:reduce){#s-tlist *{animation:none!important}}\n\n";document.head.appendChild(s);
var r=document.getElementById('dema-root');if(!r){r=document.createElement('div');var c=document.currentScript;c.parentNode.insertBefore(r,c)}r.innerHTML="<div id=\"app\">\n  <header class=\"hd\">\n    <a class=\"logo\" href=\"https://humanpotential.pro/catalog\" target=\"_blank\" rel=\"noopener\"><img class=\"lmark\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGgAAABQCAYAAAD1NTBhAAATPUlEQVR4Xs2dB9AsTVWG3x8xIKL+BBMqJQJFFsyICRRRQCSnsigUUVFMmAAFMyAqKoZSAUEl52woCSbMIFWiYE6YQAUFxIBYz1Y/t87t6plv/92e/ThVX83endmZ7j75PafnXnLppZfmnOhy7bn/144fkeQzktw0yUcmeY8kV0hylSTvmjjGS5K8M8kbk/xvuS/j+Zckv5PkpUn+rDvnOE9Kl5wTg1gMJ3y9JA9O8tlJPvSks1+mNyX5tSQ/m+QXkrwj2Y0ZQZkpLGfSqRmE9PIHcz66MeaeSd63jfTkCzAgxyj9epKvSfKq9gXnT8YkzcwpiIlBMOerkvxWkvs25mBymHRdHJl1yiMkAxzTpyb5lSTfnuS92jhPtm6n0iCZw/ERSb6pMYtFYLIuCszD95wnMSbGIxP4t2N6SZL7NP9VzfRmdAoGqRVM6Cea1tRFQEMqYzj3J0n+trP9W5HC8T7Jzh9+eGdu9T2M6/LNN901yT81Jm4aPJyCQUraDzVbTuSEROqLlNS/S/LMJM9u9v4/t+LICn1wkrsnOwZg2jTJjpGxw6QXJblziwI39ZtbM0jm3C3J01t4q0lD8vj89iQ/nuTRSf6hLJ5m8ZSk82dcX5jku1rIX82cTPrmJI9qwsb5TWhLBmkartYCgo9qpkymcfyLZvJe0WaHZtWg4NSk70F4GMe1kzw1ycc14arj+/ckn5nkNVuauq2jESaJpMEcAwI15y+TfH6yYw5mwwTSxTkPYrxGb4zpT5PcIcnvNk1hbPqsD0zysBJMbEJbaZBacqNkl0e8X5sYxCL8d5LPK8ypGf27E6ExMIycDXThGp0VYC63T3bRnddOpa016KFJ3r/kOEyIZ/5wYw6TWmIOksr5Lf8Yiz5xREZuf57kaxuzFDKIseGnrtQYN91vbqFBas9nNcnSfBlK/2GST0ny1rYio6z8JDlGR0vPrOjHs1r0ZtCguf7yJD+5hRbNZpCT4fjzSW41CAwIY5+xMhltPCDpzVv2ru2fRTwDfO1fmwYDjPJ5iWQeQC6oAiZbTeJe+NNPamCr6cMUQrpnEhNBusgRAD+VMI8AkM9diXpkzj2SfHez/VsTY3tDkp9qKMcoinT8r07y0y2fq1p0zSRf3MLuqW5jpgZpf9+7ZdsfXyI3o6PPTfKyBQYppbdO8uKiYdPteqMeFIW+OsmPrIyPeXxYSxuuXkBT7vU3yW7OlCymadFMbpv33K8NVJ+j9D1nhTkyAbjlIY05Ig46cp15NaOHfu4DA7SBcX5Ly30MZio5D7SNxFptd95EeN84G+mexSAl5gMaUq3jd6IEBICkZ9l4EIdPb4ul+VX7ZmbrNd+BTECBeqhNLZUTRNwfn+SvBrnR/VcYfBDNYlDVHrJvGaNzJ8JZyrhl7lXb4lRyQQy1D9WY0e/EAyu8w+e7JPmY4j97LeJe/5zkkeWEcyDcBqmfVi+a4YNUdSCd329VUQfIIoCvfWI7jmyzCR6IA5PWlMgcklrCWxAHEO4Zk+eZn5Dk65Kd1vssHT/PI9qEerS6+tpfbTAQ5lghBeS9RQN8j04XZjDIgf1Am3BP+BTM22iw/pZ+hFc2B+xiiThQfwFo3YLA0kDQCeklBQCI54UL41aoGNsTBgNjLuSB/9XOHSxUM8JsJIz7vC7Jt7a8goVncDhUYBC1bEQMnpIyUVGfABJRwZzqj2YRY0Qrv7I9owoG5x6U5OUNbe/Hbz3rackuasU8o0WaUrSeMj651lFR6AwNOpTUqJuU5M+F4Eh96JOT/OOCqTmWeIYajBAR3vd5G8wjYjvaVB1Ks4IEiHuNcLORBNXv0DrwOsjvOf5gkr/fiDmQCSlM+Y6m8VVTOA/+hm8dhd2OdwkrnEIzGcREUf3+bw1r+5wkX1CARiWYDhoy9jXTOIN83m82X2QQo8YQkWJ+NX891RSgn/cUmsmgfclFx0YTPOhfqlZRqXxLMUE9LWnrWcj3GjGW/yjmzHF+WcttZOZJ6TwYxCIyWcLYjy1234IejYKgDuJ6PSnlI20967sRufB/1GAeBUX/RADwwFO3W0lrQYJOdCYx6f9Jdhk7fXHAIzV64hwIOKDqqACmVH9aa+p4z+73VmOFhyQYR6IMxrdkcvn+Q9q4CPv7cd2mQVU8c3YnD88a3nOJQVtGLbT3/kxXijC85ntyi7Wc6YOS/EFbzMtCLACMJUcZMd9nEhgQoPQRHSUJun149hY0XPMRg7yQvITWI1WdSV35iBo8UsLiYtqu1SEG0L81HO61Z6Dd39a6PMk1xNA4knc9P9n1Vd+y9biZmyAAdIU+r0E5SmvVJk0byAI1nxsPUA2Q6ie3+s8hySfPYJxvLhzmPgQpfz0KinoGyZzbtfgfVd+CqsNVe5BabP2S9vAb6i6YRvxCNUG0buHMn9IGi3CR4FLwq40eLBCR4y+fgRDYJlbHuWWQQDoBhgfzL5p/ZZCagl+Ao9hjMSbpEKkZOXmDExePAd6sJadQ/xwHTVGNckZvfoSTiAi5Fu1C+0ECbNs1l6H547bNF5oLXfDJ7QN+hoowmlh74hZ9xWWkGrGKxPActt/8RmVSH8UxAEJcmeOEuc6gQQd86FFHz8BkECEuQOgo76mIw72K5sgkTKLZPpPU9CFkVG9rbsP8wMhw+CONqAAttSHuxe+tF0GHznvpd6yxQvD9zRRDOybKIENfUFgTxyp5LqRY04wjz7aN9rELOU9FFthdcMVB0vg9LWfqNY9J060Kuizj1Uz62fA1Iyb5HaYUs2vOpZDOmLsJruNx/YG26Gi9MC5MnA/kYnIQbHRVawnnhq0fQTeHECE1SDALTJfmSHuMtiyDK1CaK8wBGoGk9wxS8yiu0S/QA7GAod+74IucIwL09Um+qIGi1HuOyR0ZN1Vjdg5Wt6GWcyRapBSyWxMY5CLcsTWuO3m5CzeRXiKktx3CiY68PwwHEFWde7+j4DA++hjwKXWRuX6taVAGXT/Z1W2IQGUi96boRg8BiLsLtEQsKAuL1h3LIKwAeSDPpgbGHlRNq5pzoe8bBqm6hJZEPb2kgUU9ZgJjRmRgMgo+FJyvSPJjHeLAOZJOGNQ7+krew9C8Dy7YcUHRbpQXKThnMe8YIigANaGNWAvCkaAJlOWNShltToak2kPOUe+AOag63890kE58KbNHUAjzidC8pmrfw/fo5tR3/miS1w9wti9pm5aFmUbaXv3vrPmzluRlKAXrq6DWHJRdiO/iC1SO/KPaRL7HBGGjIQZpJGP0dexxKWSvEouTt73JwXMeqQMROEu6ZSgJJpGe5O9oQGSBKLrJiBGppcfO2d+zlqYwWAeS1Moknke36jX5Ek5V0NKFo5eAXi/t9ikJjcX80MBRpVvnTTBj2H8Wad+JyhA6F0JLgW8DYnIj86wg6CyCWYwN5IN2aBXB55OMP8pQd0Q66fMipHom2cUzIpw2yel50ZI1uRwMYqcBAKAmxCgFUJNtF/tK6kxC/dHsF5Tes6rJ9M6tBQeVdL7kGNh9TZkBAyg3mkr9aRTqb0UGZ0SXN2gPqc+nNvVQLuLD93WjEFykFVY7PjNRW9NOnweTeD6m1oFrnkCVl3rXeubACEDaLy0nlFiSWGw9PkoBXbMmM5JUBV4TS7Nj3X2oSWbD9WuNSgAW2WjFv7X5XAhoSPsRSaU2U8mdcZTpPfEsJoDzJFCpISjn6GEgNzsrJ/F3D0hy3Q6d5rcgGPgmF6snfi9iPmO+NdhgTdngZkldC2GYTRvbRYkqO97YvQzpqDjStktjB+AhSMKSvayEVrKQS6Qkki37vKVE1WZ89onWPIbrAT1/caW+wzWAv79dmj98Htvoydj3SVRhEkHEPnNfI+5D5EjkTHDynSVKNbJEcGg/polzl6hyQ9Ubm8++0RHUA4rA31lRDpPgujUG+czHtWhNCKlfABNIGAHwaS4mo9B6oB6kUQmUnBMTJTN3Th4vLELZOSdVAcUEkS8B82h+DiXTGhjEn2OWORz/uG1w2wmvDHKQ7HwDjseZKuWq5Vnm5FDivQi8r4eF6x2/Y4AhQE0gBz3SgT+iVbf6ED8Dp1ByQPqrmWRLI3MlxB3lUv6ediyA1S1IAXZdFbp7J/k5rYIn9Tskf/gjfZHmQOe8rx3eN6EjEGCzV63xVKoaRSBT3zolAeOM+uoYMzAOJqVKPgwBheB1ZKPAwO8wQQCqs5P0KvD9+rObHGG7IDS9VnCCjb8AiSSLLKCdMvsu+lnBhFGMAQoDZiFJzEbZfDVnDt5Ij3M3bO27Xof2M2b8C8yv1/JMFoEtmCPNkZg79SBfnqRpVQv3FdTRdRVNEFHQgoGc1/LIRQxycSic0fIKYCcGxw1m/dWFUVrpUXBfzpqPQ/JrvuK9WEzwRAt2FByJ/ggwer+BT8JHahUqGc1hSm0FrnUxo7pZa8F9WGMsA3kf3UwXafWoaUQp4aVCFPDo/MdMrGFV+xK4GpPnqMRrxnCKdN0Ae6z5BYpodN70TSNoO4EEURmtW2hW3zRCJEpBcsnfQThvmupr1CiTaWzhGWwaPjaiM0CggYS3PP7ePk0j0sg2zyLCXrAvoHYnruPHOeIkl3wD18NczBRaclkJgWPxR5Gbz+zLGwoSjL9TW8wtaLjmp25cRDOQajbi0jNQGwQhVJ3d4QQrowGr3TRzsO29gp/4C1+aURNgmMo5yg00nSi5lTR3YHLkTH3jImOGOdSgMEkztKcPhoZpyXlsPzH4AHpha6QSqhaRi1HdhUaDlkkzqQ+ra0Is4sB4HfvJ6DwYZG5DGZmC1QghILcxMYVxPVUNuSy0dC8Ycp0G+1DdrIEFPoKcyYLf6B6b0VbJ5xo5eSIpcpgRekBEtxaYmJuYAux7XCOeCaxStQdhAu1g9yCfT8ocaCaDuNco/ByFzS4COBp2XRPjkRyGFmFzmK3I59E0CZrR50w0tbANcy30Xwq5p9BMBi1J9cih+h3Ol1e+9Fgc57+h63iZTZpaFpg8qi97c55GQvLCtah2SXun0LE+SIeNP2FBQQPIFTBfVChJKulLW9rt7MSpyxPe9jgb/cpAPFtETjwbkHWp5w4glnyKfKvHCCG1igSTnXjmXFzLPOinINk/Kqg5dpe3JoHwmAosyG9PPIOq7Shzd6IwgboT9zAh5ohk8wZggNLZxCJSj0E4rPlIzIsFHmF/kHkULcTMrSfyNCCzNdO4Fx2rQS4wE6JqSQ4BAqEJgykgxrzIggaUkalwstSceDmeWmQwgflDC2leBG1YYvQ+JEIBWkCbGS9WrzslfDZdQxQrGUMf6rvomETGRCkdTXRcMJUSCExaM4170QwGVYlCaihC9bUXbDkvGlpDCEAGwKLYYqJm9jjaFtRDTr4pBPhlabz8BgSexLfP4+glJOA4yrRJs4IEzRLmApNUozIWmb07teRcyQnSewCQWc2Ck7Qn7xgUuf7WgKZGiQoDiPkScxwPuRI+t5pE5oy2O4ejzRs0i0FOjrcW0s/m4DQpVCOprSyRDKYWxUvzhISktZapQ4j7O3edOkSNiGb+pcXVjKE9JLZ9zsRmALqERmDvQTSLQZBMemJbZO5dG1BQe/INJ1XJ39LLQNjNBPvt+YbFWxyt92CKsQBraDovtiAY0s86H2po7K2aojmzTZwMginYcFuGXUwmAWBJVKaZ6CeiFuGgWQDQYxZhy1c2I0CkBLRdoflr0aZzpBWMNqlqHpkL5p1AaJr2QLOCBEmGwKhfavUkF14tAWejD2EE+VcCWQZVhkGzu0wloi9yNYTK186MSNNGjYlAxhK7c+LlfkSqU1+HCR2bB/XkgFlU1J0CXLX1fAZ/o7f6otJuRzCPtij+TkUyYYR8qBV0B7FHqE8F6GEjnTg6rO5ppg+SKs5GBdNBW04mOQQ1GPkiiQXQkfP7U/wxnhFz1HSEjZpQX4qgAkyhcUpYfQoG7Uxnmyybg/ttkywCyDHmYtR/J5kksiCn+BuRzAHlptTu1sXqP/G3xybQi7SFBkFGb1RNka4+omPCdNYQqnKtb6d/dyJ3X5MiPKmrWzk/6llndQgdRVsxSELS8EW1B02Tx/92BcZGwQ6fhcYY7p4XMV7HwJj470IJaOq2ff0skE7dqj8yj0fTlgwyeuP/CCIw0OwZnnIedIFoD9Sa7FzE4NT+Rx9n0srY2JJCgwmIthpTrQOIAbvMlxrvp9DsMHvNjrMFkfxm6b9I43VgJLm8pgU04TwIoBegk1SAfnAZYm+cPpN3/gCmjtq3ptIpGKRDxaZTPqatSolUq5BYF4HaEb7Ld5VuTY6B3AZzS/4Fid0ZfusrGRu9fZuE1T2dgkGQi0ARj41JvFiimgvzDP3QeZLhtgKjqWaMmDS0C2B3es4zoi19UCUdK5k7NRg6Q+mWEQQ177Fwtm8TyOzr9I9GneY8Qjm8BexkzNlJ9on/L2/NHQtBFMfWDnqqJc2KtC/wODuCqoLLC255VwMNLtBJNOfCApyYQVLF4cjQQbppVjyknXcLomxCsEL5A8bUZvvZwrBK58UgJbFqDD3bvKqf/mkSWN6NQ+P+WXghTSrieoeQ5pd7gEazZ5XQn0bFkUCdlP4fB4/OpspK8K8AAAAASUVORK5CYII=\" alt=\"\" width=\"52\" height=\"40\"><span class=\"lname\">\u0412\u0441\u0435 \u0431\u0443\u0441\u0442\u044b<br>\u0438\u043d\u0441\u0442\u0438\u0442\u0443\u0442\u0430</span><img class=\"lfull\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAb4AAABQCAYAAABmtBCvAABE30lEQVR4Xu3dCfy9/5/P9feELBF/iUiFkQzFZFCWSdGMZsIkQlkGhYzdZI/BSMoyzWAsZRvKMrLN1Kjsk0KNMdnXGbLMRNmJiNv92/XI+3e5rnOu8znns32/53m7ndv5fM65znW9l9f7tb9f7/d73/veN54Jn2+M8f+OMf7O8vyvPsb4V8Z48/6PLZ9r3Bddrnu/G7TTs/6BMcZfGWP8+THec8+/Ncb4o2OM3zjG+K3LNeB6v6udrxHrsXvNfbnjjucAfvW3n+PBd9we7/cMgg8T9iL04BuPMX7YGONrjzG+xO27eDG06w+OMf7rMcZ/Ocb4A8sdCMDafMfLBvoyX4Ggv2TuUhRmOt3D+lmzMvfS8Jra+pJg3NDQP7jwqX9i4VVfYKErQvHXjjH+8MLb7orlC8dTC75ZeHz9McbHjDE+dBqjS5jTY2FmmH91jPHjxxg/ZYzxf4/x6rS+xvuHjDH+9UVj/UtjjO80xviL90X6HjRW/+yi9NDuv9AY4z8eY/znr3Du77gNsvT+vTHerKOvvHPb7zjG+EV3Onkd+PxP2MwYyxccY/zEMcb3WDQowGR8P7sVn1pryhKFtPZ/aIzxH40xvtkY4weOMX7bKyPsLJd/fozxwctcE+A017cRaeb/yBhvGJH/MS7z9j8u9HVOufoiY4yvMg3Ol94ZqOjZtd9ijPH/jPHGAvg1Y4w/dPBZT4VZqP9rU1t/+Rjjc15YW18SjBve9J+MMX7w0jAhkXjVjLsb9BXhqQRfCw9D+rkLo5gFXvE+TMnft4jnPRRrIaxNX2+M8d+PMb7XGOMXvjLhB39tik+w+J5aqXgqJPi+7Bjj46aH/meL4DtCV+afEPOOFv/mGcHHRU+RC3/mBQs+ys/c1t+/CL4j4/KuIUtPKIbQI/AAz0Qff2qM8Zenz/7C8vfburbeKjyF4EvofZkxxicvlgciQlhzgksuRgRkQX7uwnyealFq39cZ441FmlCujZjgFxtj/LxFqye8X1Ow29hqL/T+NsN8/Y1JMyf4j8KaYLl5wRc+80OC0fO8s6T3BOVLgDGZ24qB33EalN2S29DEL1tCNP/7NNd4VILxnEfhjheAxxZ8CS2xEokiNE4E0nMRSQLvd4wxfsniKpJd+Rwg+P6dMca/Ncb4xyfLKAGtrT9jjPEnFwvwnvDyMpGLM5fUHLfdQ5r6nxhj/PDF3Y3R/brlB3uafM9KSXoqRe0heE1tfU4YJwoCt/fXWjxQaOGPLfFxCsQdrxhPIfgItx85xvgmK6GXK+mzlwSSnz9pTXCEWd0S2vm/LC/JLNr83Saml5Cj1f+0Md4k5/yfb1l8ZGbaa0ZfDLT3tOBbbPUo23Br28WRLMk5C3OO1c6Y27/G3AeuSgkta6TJr5+1hb1nbY1puMZFVpv27r83JnC0ref6uZ675u2afl2Ca2kozGMlNPMPT42wzYnQIwSz8G4xf3c8MR5T8CUovu4Y4wdMab9QLE8KsGwp/nKgNZd6/hwuA21G+NwY332M8b+NMT5hyn4s2P1PjzF+9Bjjez9zPPLW2GJSjQlFZY+JzfN2CeZ7n0oOiKntCcHalQBb084lQrpnhfUz18/awvy8U7iVUNi7z7qtW9cdbeuMxugUTYT1ft1bIwXZPJ2ioZnWzs1JsWICjqJrjHz255Yf7tHhHa8Ejyn4EmQ/bomTlDSSe/O/HWN8mzHebBnQDt8/d2ZUDLNFwrITB/npk4BLoP+7S6LLb3+LrL4WPKT5NiY0368wxvhyY4wvuSTM/Okxxu9d5rD5PjKHM+ME8VOZp/ZH0bLRA2v6z44xftcYb57Tfbfcy+vP1nHMPTqf+xswuZ619f36s7Wls/4/nLrX1neX4JTFNwu7o16UU+1prBujf2qM8YFjjH902dsmnipO//uWVzHPW8fE1/T5xZd2fMUx3vytndohLPE7F3qCOXN8C/P8oZt5zBrLrTm/lRJzxxPgsfbxReTfakloQRQtGO9/ZIzxDccYn/eCk0Rm5szt+WOnTL+E96ctWx3gFi6/W6N54Eb+yOXmBMpXXbTXuY/febFg9U1ikTgntw6X7rcfY3zEGG8SgNZChHVsHCgJv/sgY4lJ8AZ8n6Vij5jqFmSh/s9L/FdGbS5y8Pd3WDwK2poCpRCCPqap/19LpmWWafPlf4zx3172acIHjPFmvIwDbf/jxxiftDTM1pZvuihDfsvdZUy+0nI92hYHQtfaUj/di/Xw6UtbQTaoeDHBIKHqJ4zxZnvBUQGRcPo5Y4yvsbRP4QXzqF3c9f/Sqq1fflEuGhfXq2A0j0ttlcUs1jkrFbVNe7/tEgoQAxMLW8PcWOe/dOknmjrat3OYBXM09CHLXGzB/Bv7nzrG+PXLBVv9Eo4xD1myBCg6giw++QcJz5mOjNX/8BYpwW81HsPiQyAWj8XwozY2SSMq6cHnhF5W12Njz9WTy9VitYkdE/lXJwanj/ZEfbsxxn91w0X91Eh7pbl/0PJwwsCiV2Dgo6YGmTv9ztVjjlhp3MI2xVMQftKkJe/FnPwOY3bvsidniw5iPixNwsbL3s/vu8RhMV/XYOaY7xbqGwv1X9y5Rnm8WatnfWKm4Z+c/sYEG6M1ugch6LUFDDgox0f4BZY0rK2Jc9B3Fhdoe79X+m+vrV3zz5y4OYVmbk9Cy7N+9pIBDeaYV6REotaNZ7g/HvA9l32wt9jgndCTbWtrxr8/ZSoT+IVRIG+F+ae4ef3iZVsSgZ/wazy+1GpO1vC91xb6/NL5u+MZcNT1cQnShsTuaKJZR7k6ZW7+yhOaUVZIPvtcoI/1PjPxNWLcnm0Bl82VsNTWHzTGm43u7vOaiZ7loQ+Yh35wRRNMCTvA/MxvKf+5FP1W5i5G5DVn64ZcU37Dcvt+056o+d5c39xlPQO0CXMlvFgiFJDm4trtGQTvPG8Jds/z97w94dpnzYpmTFo/POehWwuMVW02duFapXb+fULvw8YYv2URetqb5dgYqoFrvPx2pg1uUHP+H64s9ksRb6E0yA+w1cBnzZHnVpwhyzXFqvlk3f/mRWFb0+k1/PCa397xxLh2cayRtSdOg7GFXJ187mJ+ezEJSKjQVmmzj5Hk4vm077++vEti8fdWbCOBzd1GYxXby92mbTRg7iVxwFu5cp4DKRzGn9vRq2okxuZXLC5NWY8+p0V/oyVO69ostP9gie3Y8ziPR65B1qEtI5hV++V+0+JeFBfiitUWFpDyUN91cYuD53Jjcgkad1VHPmMpikCA9Dwb2Gn34F72hXoGeo+e9NP1/8dy33nuY7Cz18H3n7q4iLWj/qjcwkUWTfyGpb5rdRyjaf+LV/acxjtL6aFKU7+H2QVHuZQxXVu9f80xxjeY2kq5+eMb46Ktthc1foS0GKw9bIrGt2fRmP/qxQ1tG4jkD54e46/gPBe5mFvK1MeO8eY6ruNL10qKk7bxsPDAJGQJO25VNGeM0ah5Zs2zOlXxybr2m39uoWfzRlin4Kq4819Myp6qPf/GMq6ejz4J/hJ2mlt0xW3c/3e8cNw6xpfrgItM1mMaVe+qaSj9tU5GaIEhLi4M6eQYZJvJHxMY1meN8YZhO5lhq219Jpvzf1oSMCJybVacVnUX7pOXRPxHYnwxcDEKMawYePstP3MRPhjKFmjz4nsSlSrnRKnAXLizZ4HCMnYfzLAkEm4wBQFOQUkwDMmzYrpcVgToFrgni8WYux+z0OMpNMcYpG0tjcMPXUpW7TFqNVAJxNqlrZ9y4kHdR0UQ8aaUC9bLJy5CaJ0qv4XGlUKWG9fYav9egpHxsp+2thIeYl/nxgVjl8RF2ai9hCrryed74C7XJ89NABM0aIMrNUX5CBo3YRIlxBJ65o0lqTrPbPHO8BwKlLYQnNpCWMrYpqDvzS3BaW2jW/fAl6yTO145bmmep22KFXGR5QbJBYjQxX+2rCpoERCYEh4Q5mO5N3PfZYmyLFlz4lVbbro+swgEyOtDfab1S7Lofq8dxUkkaoitYaiYXy4sjMLL/zIvMTaWjv8xbfEOru7Go3GiOIh/ZW1hwlXByY2aBdP9/a/+5b+5JKD43/x9+BhvNHJzUbswNb/DcGdww/ocTdX2+f0oPLvfUcr8zQKagUn6vO/n59xyvZ3D/Nzaom0ztH1vXOorWrCfldBL2LASCU1Cr7Fv3vqdzxVCZ/WxFNv7JmbrNJb4wxE059ZnxQWiF4KLwlZ2+ExH0RAakQREOUuh8S5mLByTV8d1fjPT0WyJN45bc/tQi/2OZ8CtFyJiRpgY0kzYiIK1Jy19S/DFGL/awjBzm62Z1Ly4rvm7xZH7BLPmWmOp7hFw/ZGJx10za6u+E+sj9LcE52uE/rGCCbaYlnGalZGsQp99/4UxGlvjwRrwO981plxgkEVjQ3BMZk6cKb5bHIzAUmSaizNGS7hhvrnG10rSjKzLPUXqKLbizmtX/KnY9GO47fdwbVtLUjHeEkhSYszlRy/ZsNHF3tyhBeDl4QVwvfsQhrJhZ9o4hfiUBCrznvXI0ma1aaN2RZ/FPN3fZ57p2dyyueB9ToDxLEF86aF0tE7kuuMF41aCLzeRVHDa/2zt+c5eLxrXnrUHCc3O5KttLeDumbC65j1GGPLZW1jS97N41szTMwmCtdXnetmFs6X7WpHgFs9gaZmHU6633Ju2MrD6GktWMEVmVoCcDNG8gexJTIwlkZKzpXjUJoxLTE6chQLC3Rbt3HFbpIxyo8oQJRAIGIkhzqrMRX4K/UaBip+1zL35ln0qIxoSjkfuY4sNetIONJOimvKzh9a7PokzskQTwlzT2nNUCN/xFuBWgi84r2p9YjqiE2OxH6vFNCNGKdCMsGeLKS3TNWl0GO21r1waaWkJZItBlZk9AR0Tdz6bhJjaXr+49wTTc528RhQfsiepfpzTZvXfmP13S4djePPxPuBQX3TQfjtxF8yLFp+mPc959Jnl998s4yuphpIhsQWe0pJ6V5ACIkmltQfmYM7qzQW+957rUDYutLZk5sIR2nLN+4/x5qxEcE+KWXHnvZjmjGhEyEWcfnafSvqBW/PDO14obpHViQgRngLPJTgg7oLgAvinti8U75FEUFwvQeI+Mq0IGkkWkkdOWY3n0G9ZlSxTGZotvJ4pi0v8yALPkg21lcYowC5GlXCwsGQ6cuuIHbx2VEbuCPTd2FAGYm4gOQAaN65uMb3cohQNMd3vsliXmCOXZke8dK/mRnapF+RSvQu9x0HjKhEFit/K7k3xPIK8BbJqWegSm4B3CM4JrdagWJw5LzFHIlqemXP3CNERz4StGcX7xC/R3T1O947gWsFXnAsDY9XNR7jkCvlPp2y/tXaX0PzWY7zJcouQs/pkWxJCGOatgfht1GZxzNmn2qQvBLZ07bWgLVmHG5DG2ebhXDZiBmJRLKb695qQ1tuYn9PIZxjPxgfalA2N8Y9YSp9RMAAjExuV0OQlE5Qr0z4tbjXZmTG2xjjr8I7HQevae5vxEzrou83fR2nDfczZnKUt85alT4k8oszWjgTyWsk6glyi3PLBs1mTd7xDuFbwQYFjG1SVJ4rB2Vgr+0tqeIxvRovLvh9ZXml2uRNZjBghBtyeqKML7RzS7Fgb3CdKq6X9ab89hKwQcaS1e7b2SctmNYqBtE/Jd6xWe9G2+vwa0Njo36UgxFhkKUDz6eXNHbrg0laBRfJMCS/FciU9+N5LTJBy8auW0neyTOE1KhSvEfiD+FfrnODqJPKHIjqwTnhezgm+ri9TN/ps69BD0AGyKXnd+1b85Y4XjmsF38zM7Ku6BAk+qdJtVM/vjrERovYY+fuhVS1OIetBKvSHLrHJmfBlpwriS2bZcnlqv43RXnt4jQspxpLwvgQlqpQ23xg3DikN1ZL8Bcs2BRuMJbrMFkF7rSgWXvZqEYCSE7i/78LvvYlCjwEKZ4LvlkBj7mubyVHUjoRVwuuSNda1lLo5ga0tKZfc645XjGsF34yt7CyEtBWDyYqi3dP6Z8boO4SpWCw8FjEWmxM7lOLMApmtPlmaLE71J7d8/yVh7GUhPla7nwqsrccY/4SfeSZcxW+9ZA7+y4trWzEAZakCSxJzslfShnHzIr66VkheE2aah0prHUGuQZb1es/iLWE9zIeuajN3tvnYSlTbQ0qu/Z3aS2i5zyVrpNhu/GQOqxxFa5XALVvZe7S+tZbveAtxS8F3NMAcEL39QATMHGNDiLYL2ALxFIwNsdsLpNr8vP9Q+zBYLlwb17fa8jYnVjwmEzC2pY9nuZlvL6XflECTTfjNF2GYyxTDJRAVG5AAIwHptVp+sluhcV5vLj8C7sKHCICjYHXXTvSvJJl56aSFSwSXtWLuWG42m1N61sJsC40Plyj0zLY9PYROO1y27OP6eMc7gudI302AqP2nTFMWQEkRsgmVwNoLePu8DejudeTV9Wv0TAkU4nk9Mw2VdmqLxiUL/I59GFfz1SZ049oG4z73jgYIN8qI7D+WnoQEjD63t/JRxX4fwvyeC9GSGJV4Z54S3o+j/eg6VvBsGd8K85pU9xKsldyNBBdhwXI7+vIbVp7QgAIQ/r9EcVyfFqGO60Ng7FQQCvqqPXB0/O945XhqwRfjAy5OiS1zFqDvMbS9Ci+QteB3R19VlthCi5zVZ59ZgjlXjmOH/oWdTe13XIZc31XYmGEu269n7NvQruIHt6bzGx0o2h5ASUkyanM5z1grKo/J0C59VtezWL1agwR8tH0UrB7Wy1FvyyVtTSD/nqVdFA4xWNVytLkTGYztkdea1xzlPQnH2pFLmOUJlwjP+IcMctAGbS/L867gviM45eqMKG4JRIa5qZxPm1+7OMXbVG7fsvZml5D6fGuNr71kM0EHMUPJNzauru+N2C1yGvhPXuJN4DoMhXC2JcOG20ol3Rpz299WGGOMmmVDYLHqbFvIul4LweB7lh4Lg9tZIpR5EKexDULW8FqwdQRNzHUr/nwtYpLrxKsjDF17ue5UoWnLh3451YSgP+fi7/uKU8+JGqewbuuRcbFmhCTql4orYuKXxPhyRzvgV/+EMuzp2/PqzGicWYqyxL/CIohlXpt/1tq58YonuBcLmRIF+B+6aiP8pUL0jleKPcG3xYxuBckJkhnagDwTvwNfuU624jaImyCy58/RRpeCpspyO7U3j2Vhn5LN+POeQr91+CaB+1jxgCNM4LXCvBF4jrpRaFhfxfNYbdHBnradFdS+0JClvoXcpwlEgvOxrL51Obf1+X5rpGgZE0Kl4s+Enr2NSvvNxydtobGy5eYSXNLWrEj7Wbk7FSPwGaWV0FE1p03tp9BpCB85xpsXqHBEmbSOzwktffUc8UB7ZyWhlexka4VwybnxgrLDxe31pWOxft3Sv3PtuOMtwpbgiwDUrGTlIDwvBKwyyUMQ06GhqZgwC72sPhu+qw251rzmmJvKKO35qq3apuCxqhJcPxaWBIn217le5Qdp84TuWluNGVlcFqNtDGm4PcOZewSnY2DEZh4qqGi8MSDjwL3qcN4Y+dvobkFnEiO4sAk+yoc6nhihLQ2+zw0KjUGu8TwFubcqSrzeZN/vWPie0fYIAnZ2ic73h6Ouwi10FE70otJJ9DTTcWtgftYnL6XXokdbaHxGuarA90wPxbNZbuhxPlvvFLrHOqHGmrBFpPEP0bbnsUx5S6y7NqErOG8uKlKex2JWRvIYaStrljfF76vVWZ3VIwpJ44hWlKqzbnxmnTubr2LnhT7m+XX/hB53cvyj9nUk1pF23PGWYC34YvJKStHILkmxvgRrJm9BdMbWlgslwafEGMaCwEts8K7Kh9MAKnUl248QZWXMDE8dTkIGY1wLrrY3OEvN/b7ZtL2hcbFwKrV0S3D7WsSE4kMF6ksGxkMQcWNzzzXHMjgxT5b2FrL2zA2lRUHh5kmFlw7/XCtK6IBbjMDzHYXF69TZcZci5uoAVMKPS9xnNt47fkv79lBGK1cvRcr2DQJBdRL0Ka685VmoYo1sV+7COT5+RPDZ/2i8UzwVYBDbnkvEzUg4/MQx3hRwZ5Vq5wcvSqbPyrYMjUsC3joisCjNrCwuamus7ShHlI6UYzFeNKTGa6XLCG5jriTaGintfq8eJ57Q6Q74BmvPYbx5k+54RzDHI2ZLr4w5RN5iu9X7rBXGxJzXpYTYlrshJsmCE2toYXUfqdXckxYvlxaCFvdxcGlCJA2R0HLtLAy3FotN7Wurrrbdahzcp5qHXFyeecp995oRoxfjEcfNmpHCL3tTjU7MXhWXWdmStYjJYpJZhp0GIc7EioyJQ5aWaz5titN6DgbJWmB9iA/L7HPvD5kq9V+CmLFMxWLH1guvBsWJMsOiIsy+6nJKOwstRE+Os4oetZtHhEtYYQft7Oy3Trx3yoFTKtp0fSSmGF3JXi4m6lkKqmursw4plNpqjfD0UFBy91tjlOEscL+lhPyviwWlndYemA8HBusHzwlhk9Bzzecs7slLLazGSMk71mIZvvYGEl6UKMrNvOHevMseJ7jV9lQmrRrC+AW36dvoYbnjDDqBHRFG1OojcnO2mTuGcmsCsahYnKwcz6O9bwm+4n0EQ4dQdp339QnZMQJ+/N+27BOcXR8WjUWNaW7FMru3E53F9CyUNN9boAXfe1YNYDjG/1Z70+akAto52D+FudX/YmfGlps39xUmgkluzckaXUM5UUOxFHvaOZdcwsmcY7BOcSDkGtuSLCQYsSBYSxg7C6NC17m3CUaav2o7rk+rnwWKzySNSFrAGGN2gK5tWHaNZ3iWWo25LJ1gTvBE/8rp8UZszUmfSZZQZcg9jV/C23OLKWPCrBIuwsar38twxpz9voo1oE36WJIVgQLNEYi/tRVCf8WnUzTmNduzHCxM2M3jCSyoNqazXnlNWGt+l6uZ0Cm+nsVVO61jVY6EGsy/uWu889BwTYvxa+cRutqjM8oLZckz5nYAIY3GPdPc2wMafXWtd8om5Wgvn8DvCXSKmvEwBj9lyUY/Etu84wVjHceipXK7zFliaYvFF271HvEQXHtCr8Whqsd6z5/vHE3yM1cCLLeXRdbePMhypNV65p4gr78SbTDYDkq9Vb9TMmpnCofx+FGT9XGpRnwKPbN4xxa6Jkb3UPT77heykKSOq9BCuDS2vmtzuqw9QtecE3ptfTD+rmddYZ6VVFvPY+4/WaOErmSpWRCBTd9eruX2Xt+jcVr3YY08Fir7E16u75y3hDqBx2rzrIRrSLhyjbL8/M+S0R4CE8NV4IEVSegVG0YrvndArBhXitkp66+2UjoUZm88E7bmTVs9f93WrGzKp5NH9CMLr3aK3WZN5xKtf8aExcXiJfTywFyK2eVpS4Ii9rXDeGsnmkE7FKzqwKItcC3Fl9K0J/TW0NbG95Zr8o5nREkCCAojsPjmGNPselMguNjYNXBPz5XKTXuUNXZK+3O9dvHNR/gxKhoYC2H9+9pN8IkH0NxiiL7jRuJio83t/Vb7MFgb2MWKWAdeD7V8/Q4DoIViDAniBJ/2WcxcSB30eST+cQQYQqnscwmqGSUeZE08pJ8x7J61ziJs/sSanKlnY/r3XsY3BrZGcWi/YYXLeswyWcf21kKW1SIjF6NnTecenKGtc18TBDHtc3OQkih5Q8q9TEPK49yf+rBVc3YWfpQBVhU6mOuWBvdhAWLaYnw8GtZA9926/4za+mOXvWsSPdRIPdLW5k52s7gkQa+4+17FmZQNyqO2Wm8J0HNjegq1g2eBpU0h/p6LcrAFgsuLZYx2Pn5ykZ9rR/Q8W713vAXg6szUx4AKmM9MmSuI8KDVpjldC8y+ckV7yRy1i5Yo/tdCytePSWCeMfI1o06gaTuCb8HEaMQVWbh7QnfdLtdhRg8RCME97GWjxYsvfPuNdmEUFvQtamXWB5ov91PuLUpMi75rCGMus4SJWExtOAqM2XlracmYNIazNZY9x7VS+gkLB9dqByWHksV9JkkF7YknNddHE4DmuWU1iblxx5ZsoxoIb4NngLmVfMHqBL9H/6zLc8+cn8WVLGuV9eGe4sXGk2DcS3qZXW6sFTQgDmk8zIM2ai9FsWxWv0mR8hzXec45Gp3bSqnT3sr1GffaynW57vfcTt4T65PwNK5oTF/9Tl8l70goaq4f4t7cw3wv9GK8hEy0KcXSvOkLQY2GuPeb1z2laQaFAC3k7fF7CvE5WrjjhYPgM6k0YYIE45mtPIJOkJqb4jFwSuggLoyU0LO4ElwRrEwu2xf24mG5JdxD9hbNP6sPaJ/O+vPduXYYk3PM5FJon6QN2ahz37RF9qo061vF+l4isnTPad0zcpFdMhe5/44wumvxkPbNSOE81785ZvpQXENbl47pteOyh0tp6LHacccrQwyf316G1+xKRFTiXITepeWJ5pjSqb/3mFHtkoG5Fnq+I6z29vyFBDj3D9cOIV5bcjtygdHwZ2E/w+fa2PdH+3XuuvZNOWqHFhnDA8/iLmMZNh/XIgaR5rqFI9ccQc8oLrIH/SwJw7XV75x/j1H1ufa5/pxQWMMYNo7dzz3n561xtA9r1L7603PmPpxCtDaPR6667tU4tHYeOm/rsb+krfOYPta8HcFMQ43TPHf+7vOH0s9DaeGOFwyTykUxJ47kSuQmYHXMBJPlc6v3LWiTRSkNmcBK6PTOUuOnb3P6KUaYhcdqJMDrS4KVe0RMZU/wrYXgrfrdXiouR7EPmK0+Sgirbxa41yABHsPawpFrjqBnxMTPoeeWxDL/vi0fDxF4WwJw3kIyP29PWB7tw9bv26rS+yV98Nza1/aZ7rOm92vmbR77ub1H2zq387Hm7QgSgNo9tyPX/tH+bOFSer7jFYAAsKlb/COB18KSFryVLv6YIJgQmhjYr1xiBrNQ8r24zyVFZXN5KnI7IyHI6pIddyvr6hJog8otUDuLH7D6pORbtB3Bcscdd9xxx5Ug+DDeOfYVZHlulTR7bGD8qlZIW9+CgDP3ZILiCAjPzuCawQ0iEG9j73NAu8remzV5fVMRRCq+v9fZkXfccccddzwQBB93JldgFlAWhyoHyvwUQ3gKxPwJPq4+6dq5JbMGWT/VED2HYmd+Y+8Y1D/PEvcT31QndC/B5TFB8OrLGtqmeg7Bp13e77jjjjvuuAFi9phsMbMEA2uvckpQELtg8an3dYB57/8tYPrubbuDMklte5gtIlsBpHHnnj0F19jnIzV8nT1pmwOXqr7tJdqskweO9m3rusaM1cqF6YgX1THqc+1Tkqoagk+RjXjHHXfc8c4g5sziK0uyCg8Yrg3chMycZFCw/dT7OsC89/9e5l977ewBmk9TSFCrfeh4kVOJLVl79uEQoCHhYk+UShRZulvoHkf7c+66xoylab+RrNnZAgV7sWzsT+Cd6uOluMQ9fBSPcc877rjj7cA6w/25MGd0f7728WGuyg3ZcCq2F2JqCj4rdXTE5Ya5lxSzBc+yPQKDV30BYv4zEjoSPOwxtAk7IeB62wBsepYZmRt0/XvCQw1EVSYSpgk+ySO+O7UP0PNsjrUpW3uuhXspoqukEhdrSUW13zMUX7bp/jlcr3fc8RRI4Y3u716NO54UFamOybKuHI+TkHgoThFyWZqsHiXFbFlQKX1L+O1Vlal9n7hsxVgLif63IV/FBm5RyDWqWodC1R2psraq+r2q9QoUV73hWqyFZ0K451MYVMGQbHMXfHe8K2hdvCQBWJmy8C4nmF0zFurNVn8W31YZ6KmQTGFoCXclB/7YLPgwX3Ew7kWWCWTxtdn1qFvryHUJQIdcOjlga49Z91EPUNmhzlfrc4JLRRbbG2ZB0d/u7bibtbVHuIvvbVl7/dZ9VYDfqpl4Ddo7NScN1T5CVgHtWwi9Jt0+TWe8seTdV7UYdSUfUrmje6IT9/G/+1CYKDEPuecdrw/Ns722vEHzlqNzcK24vRJs9tZSTDtX8U4/bw/iYY4icyKJef8Ty/FciopsGTq3Rs8gP3gGleWDz2i7QpaHQsCsKEfUaFzfX+rmOxqXokUp2aX02C/fYJwlfdASuCWdyZZA1mbZmk40UL4s12iLR92+j9iohUmA/sId92gClZBwEC+h12bzW6LxTAj637luP+3CbRqn0KTb+mEseqb+z0rNJZgJyfE3odqWd7xboCALkTwEikeoVUsI/tIxxo9Z6mq+FOFHGVfcHnhirM1zRcDfNrTe1TQWngHhLjWdj9bxpXjbIQBry/GpgM+aQ+dCwl+cBVpuwJ+wFJh9jDJlnpF2OFs8rBz77LY0x/YYKiptb1+aRO/O1eKSLCvVu/uoPE+AzXFB99K/qvvvuTidTO1oHNd3ggXkilkHbK/5P2JwCgThdwtrb4Y+UhyqarF3OsMlMA4dA+PvW9zzjtcHa63qKA9xU6Iba9TxUc5+/CY3CLNci5RfRS1+5PTqBIsj3qy3BfX1u0zj8LHLcVlwZCwoNp31uD6W6ynxnuSWeYN6QoBEx/idEaZOJqvnSAePYPbl+zsm/0FL9RRWVpZbyOqjYcjC/NTli9qrQ87k8ztbEywkySwE4rx9wXUSdBxVsyVcCrSr7E4IrYVHbr1bQvuUhkNMnat2SdHmo2isE9C3QAkKvd/x7iHltXWm6AKvUbVot2AdWmPc5R0ThTGKv9jGI5PcYcy3VgAvBQshC0+Ri6NerLcRcjAaC6dTXDIWTuxIaegg5WfHujJLFpfDIm2slhyi4bPl9FBYJIidJsU90mLJnLZtQizKNoM10bfFQsytk6GLi2mzAf3k5Xw9gtqRME1OfSI4uVO613ryEnzrPX/z750H5xTto2b+KXgebYiV59BUeIjWfMcdz43WsrMBxXrPgfDjAuOpUTKwg2vFYhTUEDusatElTPaW0MaOQlvzyXcNDxmLeJktW7Li/S8noySh55rXN9ia0FyeGkp7uyUIDQJK0onN2y0YwshCIHR+2ImtAwZNFugHrw6m7T4WTMhK7d3hruJbW5pkVqYJci7hLDT9rX3MfYL5MfDc2u1jobG/hshnb8PefbaeM7vS50B6cdVTsNDh0t+dwuwO795Qn9DwJeO01eewZ4Vf+oxLkWfB+ynPhe8kOlAkeWG8nODe/lb1gympR+J963mex/TIXM9zsf57xnr+ZhyZt3PtLAx0BKfWxPycdRuPKNbzvfc8RJeMhUOTH4qZjtf03ngdGfu/D3uaTHG1tfC4FjrCbHbckOxRB3X2LB2wt00Ci/qha2HQpIkFcMHaD1e2qd9ym3TE0DoZRz/sBZwXxRruoVKNw1jXWaA0WUKPBniEeI5iZnpvIx5ElCscucd8TQu/YgFbaEGtmXOM9hTTPsKM1wwzQXCuLwncI+7uLY9FbTtFo645KhAegnk97yG+Yj05sFaMT9nA2vaRS8m+jhLbGre5H+fGy7WnhP58/1npndHvz83hGjOtXdvOsNWGo8+5ZCz2+nzJWKyVsHNjAJfQ6Ln+bOKUCX+JBnIUCRTuzI9bMiezMH3HrSophWA8tWh+79EHbmBNNHOcUZbZbPFaoNJglXTzd4kzd5zHnMGV1Xwpiqv6vb/RyNb8zYpOx/lgqgocqJAjq0wihdO4P2s6ESNBESNuUUpsktEnW9XzpN5LuXcK/OwqP8cEo61+42R1Lwof9x7GLsZL0XN6SCern/MAZFlBQs57biSVjRR8YEVRCBV70AfbfpyQHnM5woQeA42b/nfYtDM2P3QZX+Nun62CGmvrMWujtlNUP3AJo4gTmncnuAghNNdduxfbn+mnkMfMG33mvluCeI8u12MsA13tY3Mjrd7+NnFEYQ6FPMz/qXbOmD0S0Va/pfzb9iX8Y/6N9ect3jt0du4Zrdv4IJraGotocK10bq3RU96JGet1qHiJsBh6MLfCWAwn3gLjdcmYvQfP4bvOLWkfHc1OmuychOIzVt9v3XFLNiFrzCb6Fk5pfH5rC4fM0jl26HPuGAvpUk3/XURzYFHYnlIKtJjxt1kGZHYf7iEGZQ8ml5fAOsbD3RxdxPQlYal3CvaF8Rp89GJFYABriKtyuYs92ENmDSQwVMzxe0UEtqBourMgWf8x4D3hF70QPOLarBpML6a1BuH0a8cYP30pzr4ep5l5fNLURqUGJXN5jvGivBEaGOAanz3GG5f/Jyyx9JdC0/omMY3gM9faTkgQfGvXWwq5PsoLkAna/qw1xOLRnrijcy/xgPocjQmxSJgrj6FxLwUfCJDP2PD24BXo56OWw7G3FCk0KHwiacdxa1tAf5j4zxrjzb437V7PTe2lyH3K8r3PnKXKWv6AMcZ3HGN860UJ2BoLArZnzDy3PhMucigYILPlPrebQLUO2osXGgsVsX7VtK487xstFxFYHzb9di00+98eajRNcW3T+RrG7DOX/dhkif/PKYz/P24p+GYCTUPfYgoJLsKEJdVBrA2+DCABb8xsz21yK3djxPXhY4xvMS2MiAIxEsJpgVvYE7jnrIG3HRKZvODSNObGtOy/UBbgLBQwqJ5jMYopiB9D8xhiqhYfJovObG+h8GCOspm3ftdWGczWS4xZrdiwnuvoysJVgs7BwoA5aIMFunbVWeDfYWmDLN8fPWU4r+/PGq3PLAkWj72pCXr9nq251osYNoZCOIqny6J8buGXIJs3sQNLDup7c04Bkv0919+NCedW018vvKQ501+KDddqYw+uoZCcKlSBT7anbwvCLpAyFL+QHf4xUxnI5n7dTtebQzSonRS837kzNyXvBf9TqigztSN6DWhBPyl0XgSksaAIld8A+olWK2CyBWNH+O6hs0Nbw2guWpW8tMUvm1vPJyi1LbCyPXMes6xce4m96o+clEPCbx0LuwYRcEJvJoQ1YkgSXebU5SYB48KY9qy7W6DBRjgIdEsJYBU4ImkmjhndY+77Y7iIXyNYVjGgTti4FBiFe3BTrpl56DvXyuZFO1lw5o2LjwLDompvagyI4oVpWGyEnkUGfsc9xDXIFdXJJJ1STsNXZWctWPuthSkrmiaOkXgeuig7zv1lLbaoS/fOlYZZKtiQ4rdGY+s5GJlsZ0Kv/ZQJVs/rmWUoegY3KK3cxuQ8HM+NaCSeNDPfmCWrjEVC6Bmb5kvfOmHFGMzjbNyNPwH46Ut+QIwzHnVtdaZ4h3bGeCk8lCptntupbfpqW0BuxLwA2vk1Fo/EN57c6jP0Z6b5H7EoV4ReWw7WJ+mgr1zGrnFEG9qkNM407JqUy4dizUdrq+fkZl/zUONmnHgvCD3X1hdtNz7uU7kz811sz3VyPii8uXbPyrVbWXwa4oWgNPCctZNwRBCyNB3B4/c+zx1BGzc5p6zHa2DgEB7XANN6Nv0NnIHkrtvTIBJ6uZTWZvsttjy8ZsxxqLOEuIMYSffa0xZTTMyBOUVLSqpxU9MC0STGwOXCdcoFG/PDoMACssi41zAsyVAWmliMOANXeMzItSwn2YhiU7P7TBtYKywwGm5uWs/jzuPh0CbxHb9j6Vm4XPyEWDES9+e6tTZa5KHxcK2YIeg3Bi7+bU8odxTmmoZOkaQZa1PViPTd9V6HNOVHRNZKgpiiAtGO9ckN+CHLmOqX+RK34urSXzFSc80dx4oj2HmOis/xIFjTxpu1g554nvCg6klmrVGEqkgkDV9pthSTEM+Ycw60n1JEoUrBcm+WpvFGL5Qq/IGQef+l8hRr3xh4hnfVbHgMqts7Y14PBHrt0E9uW5Y8ZY/S7l6UIvuajYVx8wzPtUYqJwaUMesDzWd06IMwha1twHujRCEhNq/r2sBShbwMreF5Ltd9MWZOpMkN6r76og+epXCJMdMW9Ks/qnKxjF1bNrD93FzKW3ziPbhW8MX8uYpsURC0F3zUEItQYgjTfetMvQbKkUjiDggtovedMluYAaKemeitYPEzyzGYhFZCVntpUhHuWpDHJGgnUq9jotqt3wjfIn1uZrKFtTC5BBH6QwXZY8M8WTAYGatpBoaIzsT3MB+upSwq8+d3aJhwmN2EfvfrFyFEaCmx1/diN+41u+Pc0/OtBesA08OA7FlznzVYlJIw7F+zcNF8FqLKIRSwU679rGprWfaxEn5r17L7E7pKTRGK4meeQctWt/WbHmEWjwxtmhkmRhez1FZMDgOeXV8KWnitPQrGVGxPLJZ1E29yH/NinCkC6JgCsqYVYHkl+GxgxydOgUDJmhLnyt3ocy5Mced1OwldcS8KjpJohB2m3oZ+5SO18xQjj/cQWsYIja8hgx4fRbuEL5rUVmXjHPjN44F+3IObfQ2uzQQf/o7nncM54wdSGBUw+X5TnM7nYt3GbKsqFGWAcFfqsjrExlvIihFDeV0ri+/BtQws943MNJKe9in+IeBsUNW7I/hm9+cWDLZ7pLknUCUSCNjn5jLJt3qZTEwAA0y7qZ0WisDpluCqbTKOtBuhWrT67p0Gz337UmFR5SaKaR59r0TVpTG7p0AMgDsLI8vNN8ddLHh09t0m7b3fYUA+L0g//y43miQVGcl5JzBVdJCXwm9ZG5XQy72E4RB6uaB8PisgHdPFhWpR55ZkaaLTU+vHd+6LmWMU5mZ+Tm5P9/x9Y4xvvmjPeTwwVkpmfXhKzGOs3i50SHPbjzBoyRaUiZRlbecR8iJM9DfluHfX+Jyio48lqLkfq7E6vq6ZX7lNcz/HoCn3ruv7+TfxieKPoK2uEXszryy8uZ3Nf+00N9oVfdVOzPzU3GShojFCr3bN49Fn+JrkrcYd7RBivFZo1+dzv4yB/2dXsPui8VNjcSkoe6DPxoOSRqkk9PbGTNtYtxQ3bSq8wWqEk1bftRZfEwwCzjSy/MZNrL1xNBla2FqQRMjcFYSQhIE5q5JZa7IwHBlJa1fDQ8EXzMSfT3FP+6fdbWk9IUITZ8D0mqwInZZe0PiUpv5c0GbabAzmEug7AuNGSgF4KUjD/NkT4a+PkslasC1BMQOuz1yErLmExvp3xWJYblxlmIV5F4dC71xsaa+SpOZMNPE37kprLTdmqM3RDveRZCpMPq8J4Ze7a7ZEW3uYrdR9ceoE6rr9kFWLsYpdUyq7jpuNO+lazILsnLspgayfrGxuXmNqnLgFWWyN6bdcMiKzoLWVpVeSylZ/g/ERq+VKYxF3LWHEakjpm9f3Ok6fCz0rbm3NZF1wTUq2aKzN21yQY93O+T7a+bmLMEcDfWdrF/rZsqBS0rjVxT7do9jYjHibsXVvBgm3vWvFoLl+KWYpQyF+vX52se5reIDfaj9XLOPGs3kgfJYFvm4PzN457bPeKXzcs1BG9nqtvAe3EHxZfTQqJj0BmNDzcPEOQoKrYG8x+JzkRuDSi+e4nu8wqFJib4kE70z0NGf7vVp0MyIEVh7NKW27MbBgCflrCOKxUJtk9HndAqcYzlMDLZuHqg3tuVpizgohoKloksZ9jln7nttwXoCl0qfkYCAUNV4P3g9upMZ+btMsJAC9+YxbCmrLqQy6nklpJJSNwak5iXG7XtYoSwq0M6Z5De26f0LiHPLcSEbi0kvYeD43l75lWWOMs9Wr7Y3POeWyNHfrmrCTnele+izOdcuzL4Vr6j8riYJBmTk3L1A7KWB4JQ+Se/EqcM8SimskcPHdFPI9zO54cTOCrzHn6ka35+j/lqg9lBnxUNauhDCel46Zm4XXer3UVuPCcOIuBYd7N955EP8+XOvqDGkUCBgDycXTInL+nZTWtaCBfiv7DsHPE9jvb+XenO+Te3NuA23YAjm3+BEm10dtj1HZUyZmsDvgLwDanMZ2zftLQ9lyxh/2BF+LnWU/Y63lr9H33b+1U/p2z6M0EXa8H5JoZKqFXJDR1+zC59ahgVsHWZhQ0scWygZkEZyj2cbEdRJHOp4KeAEqIHwN82MB89J4l7ix9bJuKMOUDuOk7a7TZ14IColEEuObm5MVpV1Ztyw+431O6M195hK1TxIwW9YFFy9cwwezXMwFi8//+sG1KXZnzn2W633vXRvKOpb3AHkVauca7otn2WN4ZDyMl+vshc274R5tN9hbM48JdI8GeFEIL8pDQm522de/eHi8y/+EZTD2WX+7uIXFF3GZUIMpDVsAVeMTgBYCf3y+3DXS5hA8IUkTy4UI1yzGPcyEkuXGxTm7rWZk7VmEssUSnAlzxMQt+xITWtb9uGahv2TMKc/nMKf+Qxr1ucW/dqGsr4/ugRckJWj9O5aibQXeJVFUYYbraQ7MnxJ8rQuuznOCO9QemYjiRxgIYeRV5ZhLkQDm5ueaO0Vf2owfzApDma8YGDdcLk9ry3i4NmUgpr3lkdlDjJRVI3YUuPzjX9eCMMe34mUsdyGPSxCNiHFJ9mhO2wc6I74j87Fj1s4pAtGqxCGJh2UEy3aF4nzn1sCtkbej44tqywyKio30VaSxXuwR5CGUT9K4i1d68YDs4laCD7J+iskp+1TigEbRgJnk0o7XRJsQoYlaPHzWBfifCrRBzz0nuPiTCwYXY9B3KfC0ypPZRM8MDIAWKo3Z+J5bKGv4PQYkw0vs9qWBMGuv0LnFG3NOeJyzFEPXd//1c1Kour8xdgAma4AFyE3u3YIVC0xo7OExlBRtTEv2N1ooLnmNksnaO+WanZFbtK1QYvhcmtXpDd0vWvU9XNLOLB3WePE3uIWlk6XNxab/0YP5FVdkgRxdZ+5F6GPokEDYEnw9588s157jWxCfJWBmjwehzTX7XOdqJieCvkgUZAGqSONvdEBJNMZbaDxmxXMXtxR8HmyiDJ6NwVJNI04TT1jYIiD4n3SemUYaDMGJCUl0wTDc45btnGF/DiIQt+Gm5J7YchklqGWHfatVFp/vBJalnWfhvkQ05rLlpDZfAwuTAvAYTHnGUYbxEKwZ51FGur5uy+LzmcUsMQUds6z2ymptuf+Pwvij30tirbW3zcBhr32PhdY0167wgmQbimMMPNpqI3vtlpUbE78UrABrPOZ5qkLJUUQPa8tcLBG/eyiife+n2nlphnXtnX+Hz7KonkvwNefGULzPi7DbUgrjY1fh1gKlRayWHLeCgGVZmr6zudCGcRVbtlwVWY2sr/zx8FgMds1Yt4Ren1ksNDhjlgapXYiFtbfWWl4qEHgp1JcwzOZB33NTPTbO+uqvwDkB9hDkUvMuAeOHTp6L3HlrWMg2mnM/yXw2JxI+1u3bQjGeNnuvhfAprJncNWssZmQLkMNot9ZRQD/2i7lOrM5vEsJbVstaw7eP7FLMwl6/u+e1VUpmdK+bMObV3uWSkLbQGj5CLzPmAhvG/dLf3wrNOXelDE0WHuCnW0qhdqIXoQnrxpr52tOey0O4teDLlNZoVp8Adi7LvqMFsZD2rKuu8x7BPpbmPzOqhNkapdSy9MT3mowEOstWseMjroaXgBIq9P1kyu8GcuMd+d3MhNuLc3QeW4S5eC5h6I+NUwLTd/ooa06s2t+l4FsHBFSp+mIz/rZwMXMaOKYs0UT8Zd5Hdgpcu5XEei60JmyQrxLOJSg8sEUfWSaNu1jkpZiV13lcL7WWTmG9OZ03Sez1UoGS65mCmiFwaazwtSCeadM5Q6fybpUpI9S5tnnkZHpaM9zV3LSUp+ZPJmzu4UO4teBLUuuQWBIBZ4vCbPUxYW1vkOq7l+Y7L4BLCecSzMJ1C/ph8AV/JefEgBPOBt/2jTv+HmL+c3AZQWP8l7pSHnPuTwmwU9j7HVrWP24aQq/kLItYBiVt1npYZ5MG90Vv4qfiLXNm5yk8p7a+BqunTLxzytGs1J661hqbUSLGQ2iD0EygGLeTCRAXIqu1fsnmlahzSRLOTAvlD8w89aji+BqQMsKalVthXiobKClMoqNtN2K/e4qvexin+SSNQ3gMwTdD3Td7Mwr6xhQlRrCSlJbZ23QZ9jr92Cj7zRjZZjFvx0iQ0zRstH0t1t5jozgvps0NEQpKXyL4HsLYLsGt7186PqUumkUXytfZxNxnCbgWfspXDDI38mtkctpc0so5wXcOjRcNH3LFdkrCJXwhz44EFOOcFZ4ldQ0t1A7WHfrOolQkAx4yj+7Zvr6H/P41IKNCQhPB1Zzwgqgr2n7c5j5+PBsr/kZnF8enr/Hrn0KuDybqXLMyArS4VcCwibR6mOey254K2lgcT5to6lWxnwPvsqnE9k7FM95ltD3AApYxiOnAESaT2znmceQ31+IoI92z+CxAypEU+dxVSteJ80H7uVqsxqU4xuxJkBADR9vztiKGz9XV5nxQZWQusXUUxtOmbejerIk9mjzqdZoFHyEdfZhH21XgiFXe72b6qg1PQf+nsB6LW7SncVNiLA+a9cBbQuh1okTztV4vyRIuzvjEYTyW4AsaRziIY+THz+qzH8N+FTXm5riT67TrqV9tLE3bsmdESSOFX7PwYkj6oKyOlPC74HsvImjJC5Dmz48fEziFxpNLS+X5I795CPYE2Dmc+p0F6Pv6jH5yx2QJ7aHFr4oG3IK5vGY0HuKiEmBal9La29B+hH9FTxhp5zT623xUJWdLyM1x06z0LeTloMArhed/v+VWpdj7/wiPqL/ebXmx7Yv3AJ/sHs+Fo2NxCdozKKadsUHgmRPzajxPWbtZgPiKJLitUm27OEI4D0WBWZti24wJTbDvMTd+XP5wxJw27LunflURgDapHBk3rDT0WehZLASkiuC2BMx++Dv+PyT4jJ+xy52uHuSWVrtGpcdY2dKsWyC3xixYZvfJpZgts0pshb0ErjU60suxMWoNbmWzvYvIw8I7lMIMlM6EwTkFIe+Nk1Q6G9FvbOuRLDHfd8ac8dxew3OwFStLBBxlVXLfuXbOVqEkIfugP26phMXKvdZ1/BDU5vnZ+nM08eocEnihI+32Eg3DHIayrQrOje978NgxPh0gHFQNd1SHqi6l/dd4UDHeHjlVGRyQ6Rw+WVIXdeYKeA5XnEQcWzDmlNpcsCUb0EjU/Euwv+suqTUaF5VBaMAVH5Zy7PQDruM2z88CJ8uI5sZFhGl0r8fAQ2nr1O/K4kuhVGpK0YYE4pbLCH3pMw8DRhc9PbR9bxNSegg+wo4iZB2qg0qQOcopRWmtvGSlGVtrW2GM2XUoeQLM1czYG/cSXzxPrUwb0mVqzgl5XZsQVmqMazYBK5GPq1tFqDajr5l67UzQ2jKlPichoG2SZpxOf8RqvDXqn6zjLG7JKGJyQj3oer2d4pzQmoWXa92n8IDKN8a5Aw3My7weGqtCBBILWcezcXIIjy34IOFngzhNQVV1mBvrb5lsfPBehJ6Jf6rJ9px5k2gLZK7MYqxoiFyz1eM8ZYq/y2gLiE3JLProwMGwXFe2gKyBwI2n8l32eVoAczbwS8FaIM0Lk6tGwgRGq+22wBB8nXyQNRCTrs8Y5Cct1SlSsJ5Dw39pyI0oXixkgofkmaFAoTNbR7bQ2DpJhDLdSSqYNdep6kVbSWnNr5rD8Sm86fsu5dj2to5oC75FYYu+tdVJG7B34kvt5BrVP8phiS3aqoalNXMuCfAxUQH3BLyxUFNzbyyOoLG3NrigO4C3snfx1pTIBKp382GfrCTJxuoiPIXga2J1wBYGey8Q8RygngUMwpPa6vXUSMPMGo3xap8J4q57yUcOvRREjL9sOeiShl5hYNY/Jo/x0GRptAiZlcfV5/xGJZSOpvM/FGsBdlSJ2RN8lDq0rW+sk/orzkfrt5UBA09QqlKhdJlSfk5zQO+P3efXiNy+DmpVAMNxYmUAEn68NN5lV0uDZ+FJniPonEJiewkrpQIC9j2isepbrj020YEiHPhUrlICiXAyv8I3fu85Yo62qzjlwbXyFqTnO2qpxD3CzxpgofJqqT7DDe73wj2yGLVTxmpWDkFHcSS0H7Il4hZI+VKVilC3To0P5R+92rMpz6GYJotNwWxW7zmPReNsPHMJo3/jbC05QkqGZ7E7Y0sZ5pEzf5KH5vWynseTeArBBzWKQDGZXGA2uAv+QtI8P/dFnbghtgQexuwwSS6IuaTSa8LsBrrV2HafU/Ex88olZU8nBtHeNvubvOzR4lKyiLixQgStnBUGdiqWek3fZsvrEsy/axxy4XNXYmSsuE7S5lajtduYjoYE4zG86lC6R/FQ1oK9fF/tROHpa/o846H9v/U9TqHx5QHCcJ1vyDWGRjBXWYFelA5baNCYsW2/HyQo/YaAEa7YEyYJWkoZYSs/wT21Q9zZaw2H6BJ8ueKcai4phSWTW66j1Qg87UQHaL5TMeZ2ahvhydrLMpoFyRb9XYojNJTF7QQIx8bZy1zSCRr3WkNWZvVWE+Izrwg+0zdr3HYf68b15shhBhQHlmbeNR453qAq5DSnMmkZJWjjFC96T38fM7lljSw/k0rrobmplC4WpB35wOeBWU/wY/6fG6q2EHiSbrRTtZnXKvT0i/aYUnGLbSMFpZuzrXsWn6MRYkyUndqBuL1YPbQ4DGCODVDIHJjJwp7bvqVFtk2gfh5Fba+qzFE0jh0hM8d5QBxIWT50XRJAWzrEOzFAiVyE3hxz0h4xC+7RLIXinms8tM8z9vpxCVozjcVj8ZOYpLJuNH7rct4ob3wpE1LbKQ2EXkwUzAM6lKy2Vy5xRs/D6DvgNUGZIDN3ufqyjOJP5o9QIDj9rhivdrKaxMjEAQm9dTvd06HCFENYM/PoPBp46Ho+SkMpAkJUYq36khWc27mx0NY5KQhOPad7C4Gw8PTF9Y2n+B3jSHKPvwm9vjOnrHyhMVVfZlrcwrxeP/9jEeoppBl7tzEcM+CuMKiSAyDN6Sm3NABhJ40YwasM/hELw45JHHWHvSQYZ9VCuFdYV+vixA8B4mbBeGH0e6WfImyxLwyfy+8PL8S99jYYY24ojIYGTTPH6ATWPcf7VkxBn7SBZui6oxatZ/md3xib9YLdgzZoizH1+7nmYcLeVg6LlXdDoH7Ps6LP7iUb0DrA8NA+S9jn7r81X/rqe+8Vbb4U2l0/vF9SXCBg8NrQWHQyxmMgWmItWZdiTKW+x1xnxEQJPN4aWZKS5o64DRM2xl5R/R+4MNkUkfgS5kshnunfb11nPBUoJ6g/dfn/VDv1S7FuLrwO807wzUCnrkW383o+SvcBbbVuzN/e7xsL9GJdSuyjxJa70fYzY2FtrCvYoK1TtNq8ys6kMLp347sFz7P/krvTGhN6Ejab+7Lm0/pgnbRu/sL7ve99p+qfPirmDJ0ge+oDFytAtZc2gG7B7y08jOXaRAD3MvkYFr/ynKnku9co8ILFZhyzZE2+1zWJQ4jcXAFCjKD2MCcRiJOweBzTo13uReHBoKSYs5TAb2hpnpMGLkY2CxqwOZ7laI7QgfjLkfniOpm3S/jdkb1ALAuVIlr4hPOa4c/9Fa+0N49g01bPtUgtREqWCkZVEOl3xoVlYI5cK3Y1z5d7FgPHYOfY4VFYX/pRHHurH+egjc0POsCM1yXGbo3ZwvZMgoLWL4nFfKIZ42U+udgdbFsR7yNCb8Y85taRmKw4HKaJyRt3rjrzt1bK1vyN69qeM+1lkaKjlAZbf9ACXtaa2uNp+hdf1KbW86WY1w1a9uxT62Yed3RqLMT03Me6QT+NxbxGq9pkDbvOvGwJ2ebGvQk0Wf68QdGo9YI/y5yVnDSfp2ksWc/xAJmi8/hpe7wG/vrfBTkXPmv/mzevAAAAAElFTkSuQmCC\" alt=\"Institute of Human Potential\" width=\"223\" height=\"40\"></a>\n  </header>\n\n\n  <div class=\"screen active\" id=\"s-intro\">\n    <div class=\"intro rise\" id=\"intro\"></div>\n    <div class=\"btns\">\n      <button class=\"start\" id=\"b-start\"><span class=\"dots\" id=\"dots\"></span><span class=\"sm\">2 \u043c\u0438\u043d\u0443\u0442\u044b \u0432 \u0434\u0435\u043d\u044c<br>\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u044e\u0442 \u043d\u0435\u0439\u0440\u043e\u043f\u043b\u0430\u0441\u0442\u0438\u0447\u043d\u043e\u0441\u0442\u044c</span><span class=\"pv\" id=\"pv\" aria-hidden=\"true\"></span><span class=\"go\">\u0418\u0433\u0440\u0430\u0442\u044c <i><svg viewBox=\"0 0 24 24\" width=\"60%\" height=\"60%\"><path d=\"M4 12h14M12 5l7 7-7 7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i></span><span class=\"ln\"></span></button>\n    </div>\n    <div class=\"about\" id=\"about1\"></div>\n  </div>\n\n\n  <div class=\"screen\" id=\"s-game\">\n    <div class=\"gtop\"><span id=\"gname\"></span><span style=\"display:flex;gap:4px;align-items:center\"><button class=\"snd\" id=\"b-snd\" aria-label=\"\u0412\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0437\u0432\u0443\u043a\"></button><button id=\"b-exit\" aria-label=\"\u0412\u044b\u0439\u0442\u0438\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\"><path d=\"M6 6l12 12M18 6L6 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg></button></span></div>\n    <div class=\"cbar\">\n      <div class=\"ci\"><div class=\"cv u\" id=\"c0\">0</div><div class=\"cl\" id=\"l0\"></div></div>\n      <div class=\"ci\"><div class=\"cv u\" id=\"c1\">0</div><div class=\"cl\" id=\"l1\"></div></div>\n      <div class=\"ci\"><div class=\"cv u\" id=\"c2\">0</div><div class=\"cl\" id=\"l2\"></div></div>\n    </div>\n    <div class=\"tline\"><div class=\"tfill\" id=\"bar\"></div></div>\n    <div class=\"game\">\n      <div class=\"gc\" id=\"stage\"></div>\n      <div id=\"ctrl\"></div>\n      <div class=\"fb\" id=\"fb\" aria-live=\"polite\"></div>\n    </div>\n  </div>\n\n\n  <div class=\"screen\" id=\"s-map\"><div id=\"pmap\"></div></div>\n  <div class=\"screen\" id=\"s-brain\"><div class=\"brw\" id=\"brw\"></div></div>\n  <div class=\"screen\" id=\"s-hello\"><div class=\"hlw\" id=\"hlw\"></div></div>\n  <div class=\"screen\" id=\"s-tlist\"><div class=\"hlw\" id=\"tlw\"></div></div>\n  <div class=\"screen\" id=\"s-res\">\n    <div class=\"res rise\" id=\"res\"></div>\n  </div>\n</div>\n\n<button class=\"promo\" id=\"promo\" type=\"button\" style=\"border:0;text-align:left;font:inherit;cursor:pointer\"><div><div class=\"pt\">\u0425\u043e\u0447\u0435\u0448\u044c \u0442\u0430\u043a\u043e\u0435 \u043a\u0430\u0436\u0434\u044b\u0439 \u0434\u0435\u043d\u044c?</div><div class=\"ps\">\u0422\u0440\u0435\u043d\u0430\u0436\u0451\u0440 \u043c\u043e\u0437\u0433\u0430 \u00b7 2&nbsp;\u043c\u0438\u043d\u0443\u0442\u044b \u0432&nbsp;\u0434\u0435\u043d\u044c</div></div><div class=\"pa\">\u2192</div></button>";})();

/* Упражнение «shulte». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:2,day:2,sk:'att',id:'schulte',title:'Таблица<br>Шульте',
 task:'<b>Нажимай</b> числа от 1 до 25 по порядку. Цель — 35 секунд.',
 L:{1:{n:5,goal:35,limit:90,gt:'уложиться в 35 секунд'},2:{n:6,goal:55,limit:150,gt:'уложиться в 55 секунд',d:'Таблица 6×6, цель — 55 секунд.'}},
 desc:'Объём внимания и периферийное зрение: мозг учится видеть всё поле сразу.',
 skills:['Объём внимания','Концентрация','Скорость поиска'],
 why:'Внимание дробят уведомления и вкладки. Широкое внимание помогает быстро схватывать суть и не терять нить.',
 labels:['Секунд','Найдено','Ошибки'],
 run(done,c){
  const N=c.n*c.n;let next=1,errs=0;const t0=performance.now();
  $('stage').innerHTML=`<div class="gi" id="find">Нажми <b>1</b></div><div class="sg" id="sg" style="grid-template-columns:repeat(${c.n},minmax(0,1fr))">`+shuffle([...Array(N)].map((_,i)=>i+1)).map(n=>`<button data-n="${n}">${n}</button>`).join('')+'</div>';
  $('ctrl').innerHTML='';pop($('sg'));bar(0);cnt(0,0,0);
  let lt=-1;every(()=>{const t=(performance.now()-t0)/1000;cnt(Math.floor(t));const rl=Math.ceil(c.limit-t);if(rl<=5&&rl>0&&rl!==lt){lt=rl;SND.tick()}if(t>c.limit){stopAll();done({timeout:true,found:next-1,N})}},200);
  $('sg').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('done'))return;
   if(+b.dataset.n==next){b.classList.add('done');SND.ok();next++;bar((next-1)/N);cnt(null,next-1);$('find').innerHTML=next<=N?'Нажми <b>'+next+'</b>':'Готово';fb('');
    if(next>N){stopAll();done({t:+((performance.now()-t0)/1000).toFixed(1),errs,N})}}
   else{errs++;b.classList.add('err');shake(b);fb('✗ нажми '+next,'var(--err)');later(()=>b.classList.remove('err'),300);cnt(null,null,errs)}};
 },
 result(r,c){const l=level(r.t/c.goal,[{v:.75,t:'Отлично!',s:'Ты видишь таблицу целиком.'},{v:1,t:'Цель взята.',s:'Держи взгляд в центре — будет ещё быстрее.'},{v:1.4,t:'Норма. Есть куда расти.',s:'Смотри в центр, числа лови боковым зрением.'},{v:1e9,t:'Это тренируется.',s:'С каждым днём будет быстрее.'}],true);
  const pass=r.t<=c.goal;
  return{pass,gap:`Не хватило ${(r.t-c.goal).toFixed(1)} с до цели`,num:r.t,unit:'с',lbl:'твоё время на всё упражнение',score:r.t,low:true,txt:l.t,sci:l.s,
   stats:[[r.t+'с','Время'],[r.errs,'Ошибки'],[(r.t/r.N).toFixed(1)+'с','На число'],[c.goal+'с','Цель уровня']]}},
 pv(pv){let k=1;const reset=()=>{pv.innerHTML='<span class="psg">'+shuffle([...Array(25)].map((_,i)=>i+1)).map(n=>`<span data-n="${n}">${n}</span>`).join('')+'</span>';k=1};reset();
  every(()=>{if(k>10){reset();return}pv.querySelector('.n')?.classList.replace('n','d');pv.querySelector(`[data-n="${k}"]`).classList.add('n');k++},550)}}});


/* Упражнение «pojmaj-krug». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:38,day:38,sk:'spd',id:'catch',title:'Поймай<br>круг',
 task:'Круг выскакивает в одной из 9 лунок. <b>Успей нажать</b>, пока он не спрятался.',
 L:{1:{N:30,show:1200,goal:24,gt:'24 круга из 30'},2:{N:30,show:850,goal:22,decoy:true,gt:'22 круга из 30',d:'Круг виден меньше секунды, а иногда вместо него выскакивает квадрат-ловушка — его не трогай. Цель — 22 круга из 30.'}},
 desc:'Скорость реакции и обработки: сколько времени проходит между «увидел» и «сделал». Это базовая скорость мозга, от неё зависит, как быстро ты схватываешь всё остальное.',
 skills:['Скорость реакции','Зрительно-моторная координация','Быстрое решение'],
 why:'Мы привыкли, что думать быстро — это врождённое. Но скорость обработки тренируется, как спринт: каждая короткая попытка делает связь «глаз — решение — рука» чуть короче.',
 labels:['Круг','Поймано','Промах'],
 run(done,c){let k=0,hit=0,miss=0,cur=-1,shape=null,t0=0,rts=[],tm=null;
  $('stage').innerHTML='<div class="holes" id="ho">'+'<button><i></i></button>'.repeat(9)+'</div>';
  const hs=[...$('ho').children];cnt(1,0,0);bar(1);
  const next=()=>{hs.forEach(h=>h.className='');if(k>=c.N){done({hit,miss,N:c.N,rts});return}
   k++;cnt(k);bar(1-k/c.N);let j;do{j=rnd(9)}while(j==cur);cur=j;shape=c.decoy&&Math.random()<.22?'sq':'ci';hs[j].className='up '+shape;t0=performance.now();
   tm=later(()=>{if(shape==='ci'){miss++;cnt(null,null,miss);hs[cur].className='gone'}shape=null;later(next,260)},c.show)};
  $('ho').onclick=e=>{const b=e.target.closest('button');if(!b||!shape)return;const j=hs.indexOf(b);
   if(j===cur&&shape==='ci'){hit++;rts.push(performance.now()-t0);b.className='hit';fb('✓','var(--ok)');cnt(null,hit)}
   else{miss++;b.className='bad';shake(b);fb(shape==='sq'&&j===cur?'✗ это ловушка':'✗ мимо','var(--err)');cnt(null,null,miss)}
   shape=null;clearTimeout(tm);later(next,300)};
  later(next,500)},
 result(r,c){const p=r.hit>=c.goal,g=c.goal-r.hit;
  return{pass:p,gap:`Не хватило ${g} ${plural(g,'круга','кругов','кругов')}`,num:r.hit,unit:'',lbl:`кругов поймано из ${r.N}`,score:r.hit,low:false,txt:'',sci:'',
   stats:[[r.miss,'Ошибки'],[(r.rts.length?(avg(r.rts)/1000).toFixed(2):'—')+'с','Реакция'],[c.goal,'Цель уровня']]}},
 pv(pv){pv.innerHTML='<span class="pho">'+'<span></span>'.repeat(9)+'</span>';const c=pv.querySelectorAll('.pho span');let p=-1;
  every(()=>{c.forEach(x=>x.classList.remove('on'));let j;do{j=rnd(9)}while(j==p);p=j;c[j].classList.add('on')},900)}}});


/* Упражнение «poverni-figuru». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:21,day:21,sk:'flx',id:'rotate',title:'Поверни<br>фигуру',
 task:'Справа <b>та же фигура</b>, только повёрнутая, или <b>зеркальная</b>?',
 L:{1:{N:20,max:90,goal:16,gt:'16 верных из 20'},2:{N:20,max:180,goal:16,big:true,gt:'16 верных из 20',d:'Повороты до 180°, а фигуры сложнее и крупнее. Цель — 16 верных из 20.'}},
 desc:'Мысленное вращение: мозг удерживает образ и поворачивает его «в голове». Это одна из основ пространственного мышления и гибкости — способности посмотреть на вещь с другой стороны.',
 skills:['Пространственное мышление','Гибкость','Рабочая память на образы'],
 why:'Посмотреть на задачу с другой стороны — это не метафора, а навык мозга. Мысленное вращение тренирует ту же систему, которая помогает перестраивать план, понимать чертёж, схему или чужую точку зрения.',
 labels:['Пара','Верно','Ошибки'],
 run(done,c){let k=0,ok=0,errs=0,q=null,t0,rts=[];
  const SH=[[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[1,1],[1,2],[2,1]],[[0,0],[0,1],[1,1],[2,1],[2,2]],[[0,0],[1,0],[2,0],[2,1],[1,2]]];
  const SH2=[[[0,0],[0,1],[0,2],[1,2],[2,2],[2,3]],[[0,1],[1,0],[1,1],[1,2],[2,2],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2],[1,3]]];
  const svg=(cells,rot,flip)=>{const mx=Math.max(...cells.map(p=>p[0]))+1,my=Math.max(...cells.map(p=>p[1]))+1,s=Math.max(mx,my);
   return `<svg viewBox="-0.6 -0.6 ${s+1.2} ${s+1.2}"><g transform="rotate(${rot} ${s/2} ${s/2})${flip?` translate(${s} 0) scale(-1 1)`:''}">${cells.map(([x,y])=>`<rect x="${x+(s-mx)/2}" y="${y+(s-my)/2}" width="1" height="1" rx=".12"/>`).join('')}</g></svg>`};
  $('stage').innerHTML='<div class="rot"><div id="ra"></div><div id="rb"></div></div>';
  $('ctrl').innerHTML='<div class="opts"><button class="opt big" data-a="1">Та же</button><button class="opt big" data-a="0">Зеркальная</button></div>';
  const next=()=>{if(k>=c.N){done({ok,errs,N:c.N,rts});return}k++;cnt(k);bar(1-k/c.N);
   const pool=c.big?SH2:SH,cells=pool[rnd(pool.length)],same=Math.random()<.5,steps=c.max/45,rot=45*(1+rnd(steps));
   $('ra').innerHTML=svg(cells,0,false);$('rb').innerHTML=svg(cells,rot*(Math.random()<.5?1:-1),!same);pop($('rb'));
   q={same};t0=performance.now();$('ctrl').querySelectorAll('.opt').forEach(o=>o.className='opt big')};
  const answer=(a,b)=>{if(!q)return;rts.push(performance.now()-t0);if(a===q.same){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');shake(b);fb(q.same?'✗ это была та же':'✗ это была зеркальная','var(--err)')}
   q=null;cnt(null,ok,errs);later(next,450)};
  $('ctrl').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(b.dataset.a=='1',b)};
  cnt(1,0,0);next()},
 result(r,c){const p=r.ok>=c.goal,g=c.goal-r.ok;
  return{pass:p,gap:`Не хватило ${g} ${plural(g,'верного ответа','верных ответов','верных ответов')}`,num:r.ok,unit:'',lbl:`верных из ${r.N}`,score:r.ok,low:false,txt:'',sci:'',
   stats:[[r.errs,'Ошибки'],[(r.rts.length?(avg(r.rts)/1000).toFixed(1):'—')+'с','На пару'],[c.goal,'Цель уровня']]}},
 pv(pv){const sv=(r,f)=>`<svg viewBox="-0.6 -0.6 4.2 4.2"><g transform="rotate(${r} 1.5 1.5)${f?' translate(3 0) scale(-1 1)':''}"><rect x="1" y="0" width="1" height="1" rx=".12"/><rect x="1" y="1" width="1" height="1" rx=".12"/><rect x="1" y="2" width="1" height="1" rx=".12"/><rect x="2" y="2" width="1" height="1" rx=".12"/></g></svg>`;
  const f=()=>{pv.innerHTML='<span class="prt">'+sv(0,0)+sv(90*(1+rnd(3)),Math.random()<.5)+'</span>'};f();every(f,1500)}}});


/* Упражнение «chto-novoe». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:87,day:87,sk:'mem',id:'whatsnew',title:'Что<br>новое',
 task:'Запомни слова. Потом покажем их снова — <b>одно будет новым</b>. Найди его.',
 L:{1:{R:10,W:8,mem:8000,goal:8,gt:'8 верных из 10'},2:{R:10,W:12,mem:10000,goal:8,gt:'8 верных из 10',d:'Слов уже 12, а времени на запоминание чуть больше. Цель — 8 верных из 10.'}},
 desc:'Рабочая память и узнавание: мозг держит набор слов и замечает, что изменилось. Так же он отслеживает детали в разговоре, тексте или задаче.',
 skills:['Рабочая память','Внимание к деталям','Узнавание'],
 why:'Память — это не только «вспомнить», но и «заметить новое». Тот, кто быстро видит, что изменилось, лучше ориентируется в потоке информации и меньше теряет важное.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const POOL='ЛОДКА КОВЁР ЗВЕЗДА ВЕТКА МОНЕТА ПЕСОК ГВОЗДЬ ОБЛАКО ЛИМОН ФОНАРЬ КОРИЦА ЗЕРКАЛО АРХИВ ИГЛА ПАРУС ВЕТЕР МОЛНИЯ АВТОБУС ПРИБОЙ СОВА КЛЮЧ МОСТ ЧАЙНИК ПЕРО ЯКОРЬ ГРИБ ЛЕСТНИЦА ОКНО ТРУБА КОМПАС ЖУРНАЛ БАРАБАН ВАЗА ГОРА ДОЖДЬ ЗОНТ КАРТА ЛАМПА МЕДЬ НОТА ОРЕХ ПЛИТА РЕКА САД ТИГР УЛЕЙ ФЛАГ ХЛЕБ ЦИРК ШАРФ ЭХО'.split(' ');
  let r=0,ok=0,errs=0,set=[],nw='',t0,rts=[];
  const memo=()=>{if(r>=c.R){done({ok,errs,R:c.R,rts});return}r++;cnt(r);bar(1-r/c.R);set=shuffle([...POOL]).slice(0,c.W);
   $('stage').innerHTML='<div class="gi">Запомни</div><div class="wds">'+set.map(w=>`<span>${w}</span>`).join('')+'</div><div class="mbar"><i id="mb"></i></div>';
   $('ctrl').innerHTML='';const mb=$('mb');mb.style.transition='none';mb.style.width='100%';requestAnimationFrame(()=>{mb.style.transition=`width ${c.mem}ms linear`;mb.style.width='0%'});
   later(ask,c.mem)};
  const ask=()=>{const rest=POOL.filter(w=>!set.includes(w));nw=rest[rnd(rest.length)];const show=shuffle([...set.slice(1),nw]);
   $('stage').innerHTML='<div class="gi">Какое слово новое?</div><div class="wds pick" id="wp">'+show.map(w=>`<button data-w="${w}">${w}</button>`).join('')+'</div>';t0=performance.now();
   $('wp').onclick=e=>{const b=e.target.closest('button');if(!b||!nw)return;rts.push(performance.now()-t0);
    if(b.dataset.w===nw){ok++;b.classList.add('okw');fb('✓','var(--ok)')}else{errs++;b.classList.add('errw');shake(b);$('wp').querySelector(`[data-w="${nw}"]`).classList.add('okw');fb('✗ новое — '+nw,'var(--err)')}
    nw='';cnt(null,ok,errs);later(memo,900)}};
  cnt(1,0,0);memo()},
 result(r,c){const p=r.ok>=c.goal,g=c.goal-r.ok;
  return{pass:p,gap:`Не хватило ${g} ${plural(g,'верного ответа','верных ответов','верных ответов')}`,num:r.ok,unit:'',lbl:`верных из ${r.R}`,score:r.ok,low:false,txt:'',sci:'',
   stats:[[r.errs,'Ошибки'],[(r.rts.length?(avg(r.rts)/1000).toFixed(1):'—')+'с','На ответ'],[c.goal,'Цель уровня']]}},
 pv(pv){const W=['ЛОДКА','КОВЁР','ЗВЕЗДА','ВЕТКА','МОНЕТА','ПЕСОК','ГВОЗДЬ','ОБЛАКО'],N=['ЯКОРЬ','СОВА','КОМПАС','ФОНАРЬ'];let k=0;
  const f=()=>{const ws=[...W];let ni=-1;if(k%2){ni=rnd(8);ws[ni]=N[rnd(4)]}k++;pv.innerHTML='<span class="pwd">'+ws.map((w,i)=>`<span class="${i==ni?'nw':''}">${w}</span>`).join('')+'</span>'};f();every(f,1400)}}});


/* Упражнение «dva-potoka». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:70,day:70,sk:'att',id:'streams',title:'Два<br>потока',
 task:'Слева и справа бегут буквы. <b>Лови цифры только в левом потоке.</b>',
 L:{1:{T:90,goal:7,maxF:2,sw:0,gt:'7 из 8 цифр, не больше 2 ложных'},2:{T:90,goal:7,maxF:2,sw:20,gt:'7 из 8 цифр, не больше 2 ложных',d:'Каждые 20 секунд поток меняется: то левый, то правый. Следи за подсказкой сверху.'}},
 desc:'Избирательное внимание: держать в фокусе один источник и не реагировать на соседний. Именно так мы слышим собеседника в шумном кафе или работаем, когда вокруг уведомления.',
 skills:['Избирательное внимание','Устойчивость к помехам','Контроль импульса'],
 why:'Вокруг всегда несколько потоков: чаты, новости, разговоры. Умение выбрать один и не отвлекаться на второй — то, что отличает сосредоточенного человека от того, кого дёргает каждое уведомление.',
 labels:['Секунд','Поймано','Ложные'],
 run(done,c){const LET='БВГДЖЗКЛМНПРСТФХ';let side='L',caught=0,fls=0,tgt=null,total=0,tm0=performance.now(),lastSw=0;
  $('stage').innerHTML='<div class="gi" id="sside">Лови цифры <b>слева</b></div><div class="streams"><div id="sl"></div><div id="sr"></div></div>';
  $('ctrl').innerHTML='<button class="opt big wide" id="catchb">Цифра!</button>';
  const nTarget=8,step=c.T*1000/nTarget,slots=[];for(let i=0;i<nTarget;i++)slots.push(Math.floor((i*step+step*(.25+Math.random()*.5))/650));
  let tick=0;const col=s=>$(s=='L'?'sl':'sr');
  const emit=(el,ch,isD)=>{const sp=document.createElement('span');sp.textContent=ch;if(isD)sp.className='dg';el.prepend(sp);if(el.children.length>7)el.lastChild.remove()};
  every(()=>{tick++;const el=(performance.now()-tm0)/1000;
   if(c.sw&&el-lastSw>=c.sw){lastSw=el;side=side=='L'?'R':'L';$('sside').innerHTML='Лови цифры <b>'+(side=='L'?'слева':'справа')+'</b>';pop($('sside'))}
   const tHere=slots.includes(tick);const otherDigit=!tHere&&Math.random()<.12;
   ['L','R'].forEach(s=>{const isT=tHere&&s==side,isO=otherDigit&&s!=side;emit(col(s),isT||isO?String(1+rnd(9)):LET[rnd(LET.length)],isT||isO)});
   if(tHere){total++;tgt={t:performance.now(),hit:false}}
   if(tgt&&!tgt.hit&&performance.now()-tgt.t>1800)tgt=null},650);
  $('catchb').onclick=()=>{const b=$('catchb');if(tgt&&!tgt.hit&&performance.now()-tgt.t<=1800){tgt.hit=true;caught++;fb('✓','var(--ok)');b.classList.add('ok');cnt(null,caught)}else{fls++;fb('✗ цифры не было','var(--err)');b.classList.add('err');shake(b);cnt(null,null,fls)}later(()=>b.className='opt big wide',250)};
  cnt(c.T,0,0);countdown(c.T,()=>done({caught,fls,total:Math.max(total,nTarget)}))},
 result(r,c){const p=r.caught>=c.goal&&r.fls<=c.maxF;const g=c.goal-r.caught;
  return{pass:p,gap:g>0?`Не хватило ${g} ${plural(g,'цифры','цифр','цифр')}`:`Ложных нажатий ${r.fls} — нужно не больше ${c.maxF}`,num:r.caught,unit:'',lbl:`цифр поймано из ${r.total}`,score:r.caught,low:false,txt:'',sci:'',
   stats:[[r.fls,'Ошибки'],[c.maxF,'Ложных можно'],[c.goal,'Цель уровня']]}},
 pv(pv){const LET='БВГДЖЗКЛМНПРСТ';pv.innerHTML='<span class="pst"><span id="pl"></span><span id="pr"></span></span>';
  const f=()=>{['pl','pr'].forEach((k,i)=>{const el=$(k);const d=i==0&&Math.random()<.25;el.insertAdjacentHTML('afterbegin',d?`<b>${1+rnd(9)}</b>`:`<i style="font-style:normal">${LET[rnd(LET.length)]}</i>`);if(el.children.length>4)el.lastChild.remove()})};f();every(f,600)}}});


/* Упражнение «najdi-takoj-zhe». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:68,day:68,sk:'spd',id:'same',title:'Найди<br>такой же',
 task:'Сверху значок. <b>Найди такой же</b> среди четырёх внизу.',
 L:{1:{T:60,goal:30,sim:false,gt:'30 правильных за 60 секунд'},2:{T:60,goal:28,sim:true,gt:'28 правильных за 60 секунд',d:'Значки похожи друг на друга — смотри на детали. Цель — 28 правильных за 60 секунд.'}},
 desc:'Скорость зрительного сравнения: как быстро мозг находит совпадение. Это та же операция, которой ты ищешь нужное слово в тексте или знакомое лицо в толпе.',
 skills:['Скорость восприятия','Зрительное сравнение','Быстрое решение'],
 why:'Половина работы мозга — сравнивать: это то же, что и то? Чем быстрее это сравнение, тем легче читать, сверять, замечать ошибки и принимать мелкие решения, из которых состоит день.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const A=['heart','star','drop','moon','leaf','key','umbrella','anchor','bell','house','fish','cup','bulb','flower','eye','bolt'],S=[['half0','half1','half2','half3'],['tri0','tri1','tri2','tri3'],['st5f','st5o','st4f','st6f'],['hrf','hro','hrd','hrh'],['dmf','dmo','dmd','dmi'],['sun8','sun4','sun8f','sun12']];
  let ok=0,errs=0,q=null;
  $('stage').innerHTML='<div class="same"><div class="tgt" id="st"></div><div class="four" id="sf"></div></div>';
  const next=()=>{let opts;if(c.sim){opts=shuffle([...S[rnd(S.length)]])}else{opts=shuffle([...A]).slice(0,4)}const t=opts[rnd(4)];q=t;
   $('st').innerHTML=DEMA_IC(t);pop($('st'));$('sf').innerHTML=opts.map(o=>`<button data-s="${o}">${DEMA_IC(o)}</button>`).join('')};
  $('sf').onclick=e=>{const b=e.target.closest('button');if(!b||!q)return;if(b.dataset.s===q){ok++;b.classList.add('okb');fb('✓','var(--ok)')}else{errs++;b.classList.add('errb');shake(b);fb('✗','var(--err)')}q=null;cnt(null,ok,errs);later(next,180)};
  cnt(c.T,0,0);next();countdown(c.T,()=>done({ok,errs}))},
 result(r,c){const p=r.ok>=c.goal,g=c.goal-r.ok;
  return{pass:p,gap:`Не хватило ${g} ${plural(g,'правильного ответа','правильных ответов','правильных ответов')}`,num:r.ok,unit:'',lbl:`правильных за ${c.T} секунд`,score:r.ok,low:false,txt:'',sci:'',
   stats:[[r.errs,'Ошибки'],[c.goal,'Цель уровня']]}},
 pv(pv){const A=['heart','star','drop','moon','leaf','key','umbrella','anchor'].map(k=>window.DEMA_IC(k));const f=()=>{const o=shuffle([...A]).slice(0,4),t=rnd(4);pv.innerHTML=`<span class="psm"><span class="t">${o[t]}</span><span class="f">${o.map((x,i)=>`<span class="${i==t?'ok':''}">${x}</span>`).join('')}</span></span>`};f();every(f,1300)}}});


/* Упражнение «svetofor». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:89,day:89,sk:'flx',id:'traffic',title:'Светофор',
 task:'<b>Зелёный</b> — жми один раз. <b>Жёлтый</b> — два раза. <b>Красный</b> — не жми.',
 L:{1:{N:40,dur:1500,maxE:4,blink:false,gt:'не больше 4 ошибок из 40'},2:{N:40,dur:1100,maxE:4,blink:true,gt:'не больше 4 ошибок из 40',d:'Сигналы быстрее, а ещё появляется мигающий зелёный — на него не жми.'}},
 desc:'Тормозной контроль и гибкость правил: мозг держит три правила сразу и в последний момент выбирает нужное. Особенно трудно — вовремя остановиться.',
 skills:['Контроль импульса','Гибкость правил','Скорость решения'],
 why:'Остановиться бывает труднее, чем начать: не ответить сгоряча, не открыть телефон, не сказать лишнего. Этот навык — тормозной контроль — тренируется именно так: быстрым решением «да, нет, дважды».',
 labels:['Сигнал','Верно','Ошибки'],
 run(done,c){let k=0,ok=0,errs=0,taps=0,sig=null;
  $('stage').innerHTML='<div class="tl3"><i class="r"></i><i class="y"></i><i class="g"></i></div><div class="gi" id="thint" style="margin-top:16px">&nbsp;</div>';
  $('ctrl').innerHTML='<button class="opt big wide" id="tapb">Жми!</button>';
  const L=$('stage').querySelectorAll('.tl3 i');
  const judge=()=>{const need=sig=='g'?1:sig=='y'?2:0;if(taps===need){ok++;fb('✓','var(--ok)')}else{errs++;fb(sig=='r'||sig=='b'?'✗ здесь нельзя жать':need==2?'✗ на жёлтый — два раза':'✗ на зелёный — один раз','var(--err)')}cnt(null,ok,errs)};
  const next=()=>{L.forEach(x=>x.className=x.className.split(' ')[0]);if(k>=c.N){done({ok,errs,N:c.N});return}
   k++;cnt(k);bar(1-k/c.N);const r=Math.random();sig=c.blink&&r<.15?'b':r<.45?'g':r<.72?'y':'r';taps=0;
   const el=L[sig=='r'?0:sig=='y'?1:2];el.classList.add('on');if(sig=='b')el.classList.add('blink');
   later(()=>{L.forEach(x=>x.className=x.className.split(' ')[0]);judge();sig=null;later(next,280)},c.dur)};
  $('tapb').onclick=()=>{if(!sig)return;taps++;const b=$('tapb');b.classList.add('ok');later(()=>b.className='opt big wide',120)};
  cnt(1,0,0);later(next,500)},
 result(r,c){const p=r.errs<=c.maxE;
  return{pass:p,gap:`Ошибок ${r.errs} — нужно не больше ${c.maxE}`,num:r.ok,unit:'',lbl:`верных сигналов из ${r.N}`,score:r.ok,low:false,txt:'',sci:'',
   stats:[[r.errs,'Ошибки'],[c.maxE,'Ошибок можно']]}},
 pv(pv){pv.innerHTML='<span class="ptl"><i class="r"></i><i class="y"></i><i class="g"></i></span>';const L=pv.querySelectorAll('.ptl i');every(()=>{L.forEach(x=>x.classList.remove('on'));L[rnd(3)].classList.add('on')},900)}}});


/* Упражнение «strup». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:1,day:1,sk:'spd',id:'stroop',title:'Тест<br>Струпа',
 task:'Нажимай <b>цвет букв</b>, а не слово. Цель — 30 ответов за 60 секунд.',
 L:{1:{T:60,n:4,goal:30,gt:'30 правильных ответов'},2:{T:45,n:6,goal:25,gt:'25 правильных ответов',d:'6 цветов вместо 4 и 45 секунд вместо 60. Цель — 25 правильных ответов.'}},
 desc:'Тормозящий контроль: умение остановить автоматическую реакцию и сделать то, что нужно, а не то, что первым пришло в голову. Мозг читает слово быстрее, чем видит цвет, — и ты учишь его не идти на поводу у этого.',
 skills:['Контроль внимания','Скорость реакции','Самоконтроль'],
 why:'Каждый день на нас давят автоматические реакции: открыть ленту, ответить на эмоцию, согласиться с первым выводом. Тот же навык, что ты тренируешь здесь, позволяет остановиться на полсекунды и выбрать. Без него мыслит не человек, а его привычки.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){
  const C=COL.slice(0,c.n);let hits=0,errs=0,ans,lock=false;
  $('stage').innerHTML='<div class="gi">Нажми ЦВЕТ букв</div><div class="gw u" id="w"></div><div class="gh">Не читай слово — смотри на цвет</div>';
  const next=()=>{const ink=C[rnd(C.length)];let w;do{w=C[rnd(C.length)]}while(w.n==ink.n);ans=ink.n;lock=false;
   $('w').textContent=w.n;$('w').style.color=ink.c;pop($('w'));fb('');
   $('ctrl').innerHTML='<div class="opts">'+shuffle([...C]).map(x=>`<button class="opt" data-v="${x.n}">${x.n}</button>`).join('')+'</div>'};
  $('ctrl').onclick=e=>{const b=e.target.closest('.opt');if(!b||lock)return;lock=true;
   if(b.dataset.v==ans){hits++;b.classList.add('ok');fb('✓','var(--ok)');later(next,300)}
   else{errs++;b.classList.add('err');shake(b);$('ctrl').querySelectorAll('.opt').forEach(o=>{if(o.dataset.v==ans)o.classList.add('ok')});fb('✗ '+ans,'var(--err)');later(next,650)}
   cnt(null,hits,errs)};
  cnt(c.T,0,0);next();countdown(c.T,()=>done({hits,errs}));
 },
 result(r,c){const tot=r.hits+r.errs,acc=tot?Math.round(100*r.hits/tot):0,k=r.hits/c.goal;
  const l=level(k,[{v:1.3,t:'Идеально. Мозг работает осознанно.',s:'Ты заставил мозг работать против автоматики — и выиграл. С каждым разом этот след глубже.'},{v:1,t:'Отлично! Сильный контроль внимания.',s:'Сильный когнитивный контроль. Именно он позволяет управлять реакциями в любой ситуации.'},{v:.66,t:'Хорошо! Контроль внимания растёт.',s:'Мозг учится тормозить автоматические процессы. Чем чаще — тем устойчивее навык.'},{v:.33,t:'Неплохо. Автопилот ещё борется.',s:'Ты начинаешь замечать автоматику. Это первый шаг к контролю над ней.'},{v:0,t:'Мозг сопротивляется — это нормально.',s:'Автоматика сильна. Именно в этом конфликте рождаются новые нейронные связи.'}]);
  const pass=r.hits>=c.goal,g=c.goal-r.hits;
  return{pass,gap:`Не хватило ${g} ${plural(g,'правильного ответа','правильных ответов','правильных ответов')}`,num:r.hits,unit:'',lbl:`правильных ответов за ${c.T} секунд`,score:r.hits,low:false,txt:l.t,sci:l.s,
   stats:[[r.hits,'Правильно'],[r.errs,'Ошибки'],[acc+'%','Точность'],[c.goal,'Цель уровня']]}},
 pv(pv){pv.innerHTML='<span style="width:100%"><span class="pw" id="pw" style="display:block"></span><span class="po">'+PC.map(c=>`<span data-v="${c.n}">${c.n}</span>`).join('')+'</span></span>';
  const f=()=>{const ink=PC[rnd(4)];let w;do{w=PC[rnd(4)]}while(w==ink);$('pw').textContent=w.n;$('pw').style.color=ink.c;pop($('pw'));
   pv.querySelectorAll('.po span').forEach(s=>s.classList.remove('ok'));later(()=>pv.querySelector(`[data-v="${ink.n}"]`)?.classList.add('ok'),700)};f();every(f,1600)}}});


/* Упражнение «2-back». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:19,day:19,sk:'mem',id:'nback',title:'Тест<br>2-back',
 task:'Жми, если клетка <b>та же, что 2 шага назад</b>. Цель — 80% точности.',
 L:{1:{N:2,T:24,goal:80,gt:'точность 80%'},2:{N:3,T:30,goal:75,gt:'точность 75%',d:'3-back: сравнивай с клеткой три шага назад. 30 шагов, цель — точность 75%.'}},
 desc:'Рабочая память — «оперативка» мозга: способность держать в голове несколько вещей сразу и обновлять их на лету. В 2-back ты одновременно помнишь прошлое, видишь настоящее и сравниваешь.',
 skills:['Рабочая память','Удержание фокуса','Обновление информации'],
 why:'На рабочей памяти держится всё мышление: понять длинную мысль, сравнить варианты, удержать логику разговора. Когда мы всё отдаём телефону и AI, она слабеет первой. Её объём — один из самых сильных предикторов того, насколько хорошо человек рассуждает.',
 labels:['Шаг','Поймано','Ошибки'],
 run(done,c){
  const N=c.N,T=c.T,seq=[];for(let i=0;i<T;i++)seq.push(i>=N&&Math.random()<.33?seq[i-N]:rnd(9));
  $('stage').innerHTML=`<div class="gi">Совпадает с клеткой ${N} ${plural(N,'шаг','шага','шагов')} назад?</div><div class="ng" id="ng">`+'<div></div>'.repeat(9)+'</div><div class="gh">Не совпадает — ничего не нажимай</div>';
  $('ctrl').innerHTML='<div class="opts" style="grid-template-columns:1fr"><button class="opt big" id="m">Совпадает</button></div>';
  const cells=[...$('ng').children];let i=-1,pr=false,hit=0,miss=0,fa=0,cr=0;
  const press=()=>{if(i<N||pr)return;pr=true;const m=seq[i]==seq[i-N],b=$('m');
   if(m){b.classList.add('ok');fb('✓','var(--ok)')}else{b.classList.add('err');shake(b);fb('✗ не совпадало','var(--err)')}};
  $('m').onclick=press;document.onkeydown=e=>{if(e.code=='Space'){e.preventDefault();press()}};
  const step=()=>{
   if(i>=N){const m=seq[i]==seq[i-N];if(m&&pr)hit++;else if(m){miss++;fb('✗ пропущено совпадение','var(--err)')}else if(pr)fa++;else cr++}
   cnt(null,hit,miss+fa);i++;
   if(i>=T){stopAll();return done({hit,miss,fa,cr})}
   pr=false;$('m').className='opt big';if(!$('fb').textContent.startsWith('✗ п'))fb('');
   cnt(i+1);bar(1-i/T);cells.forEach(x=>x.classList.remove('on'));
   later(()=>{cells[seq[i]].classList.add('on');pop(cells[seq[i]])},120);
   later(()=>cells[seq[i]].classList.remove('on'),1700);
   later(step,2500)};
  cnt(1,0,0);step();
 },
 result(r,c){const tot=r.hit+r.miss+r.fa+r.cr,acc=Math.round(100*(r.hit+r.cr)/(tot||1));
  const l=level(acc-c.goal,[{v:10,t:'Отлично! Рабочая память в форме.',s:'Ты удерживаешь последовательность и обновляешь её на лету.'},{v:0,t:'Хорошо! Цель взята.',s:'Большинство взрослых на 2-back дают 70–80%. Регулярность поднимет точность.'},{v:-15,t:'Неплохо. Мозг учится удерживать.',s:'Проговаривай про себя позиции — это помогает, пока навык не встанет на автомат.'},{v:-1e9,t:'Сложно — и это правильно.',s:'N-back нагружает префронтальную кору. Именно перегрузка запускает рост.'}]);
  return{pass:acc>=c.goal,gap:`Точность ${acc}% — для цели нужно ${c.goal}%`,num:acc,unit:'%',lbl:'точность ответов',score:acc,low:false,txt:l.t,sci:l.s,
   stats:[[r.hit+' из '+(r.hit+r.miss),'Совпадения'],[r.miss,'Пропуски'],[r.fa,'Ложные нажатия'],[c.goal+'%','Цель уровня']]}},
 pv(pv){pv.innerHTML='<span class="png">'+'<span></span>'.repeat(9)+'</span>';const c=pv.querySelectorAll('.png span');let h=[];
  every(()=>{c.forEach(x=>x.classList.remove('on'));const j=h.length>=2&&Math.random()<.4?h[h.length-2]:rnd(9);h.push(j);later(()=>c[j].classList.add('on'),120)},1000)}}});


/* Упражнение «smena-pravil». Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;return {order:5,day:5,sk:'flx',id:'switch',title:'Смена<br>правил',
 task:'Сверху — <b>чётное?</b> Снизу — <b>больше 5?</b> Цель — 35 ответов за 60 секунд.',
 L:{1:{T:60,goal:35,gt:'35 правильных ответов'},2:{T:45,goal:30,flash:900,gt:'30 правильных ответов',d:'45 секунд вместо 60, а число исчезает через секунду — держи его в голове. Цель — 30 правильных ответов.'}},
 desc:'Когнитивная гибкость: способность быстро сменить правило и не застревать в старом. Мозг платит временем за каждое переключение — эту «цену переключения» тренажёр измеряет в миллисекундах.',
 skills:['Гибкость мышления','Переключение задач','Адаптивность'],
 why:'Мир меняет правила быстрее, чем мы успеваем привыкнуть к старым. Гибкость мышления — это умение отпустить прежнюю схему и сразу перестроиться: в работе, в споре, в новой ситуации. Именно этот навык отличает тех, кто адаптируется, от тех, кто держится за привычное.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){
  let ok=0,errs=0,q=null,t0,prev=null,rs=[],rr=[],qid=0;
  $('stage').innerHTML='<div class="sw"><div id="top"><i>Чётное?</i><b id="tn"></b></div><div id="bot"><i>Больше 5?</i><b id="bn"></b></div></div><div class="gh">Клавиши ← да · нет →</div>';
  $('ctrl').innerHTML='<div class="opts"><button class="opt big" data-a="1">← Да</button><button class="opt big" data-a="0">Нет →</button></div>';
  const next=()=>{const n=1+rnd(9),pos=Math.random()<.5?'top':'bot',my=++qid;
   $('tn').textContent=pos=='top'?n:'';$('bn').textContent=pos=='bot'?n:'';
   $('top').classList.toggle('act',pos=='top');$('bot').classList.toggle('act',pos=='bot');pop($(pos=='top'?'tn':'bn'));
   if(c.flash)later(()=>{if(my==qid&&q){$('tn').textContent='';$('bn').textContent=''}},c.flash);
   q={a:pos=='top'?n%2==0:n>5,sw:prev!==null&&prev!==pos};prev=pos;t0=performance.now();
   $('ctrl').querySelectorAll('.opt').forEach(o=>o.className='opt big')};
  const answer=(a,b)=>{if(!q)return;(q.sw?rs:rr).push(performance.now()-t0);
   b=b||$('ctrl').querySelector(`[data-a="${a?1:0}"]`);
   if(a===q.a){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');shake(b);fb('✗ правило: '+(prev=='top'?'чётное?':'больше 5?'),'var(--err)')}
   q=null;cnt(null,ok,errs);later(next,250)};
  $('ctrl').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(b.dataset.a=='1',b)};
  document.onkeydown=e=>{if(e.key=='ArrowLeft')answer(true);if(e.key=='ArrowRight')answer(false)};
  cnt(c.T,0,0);next();countdown(c.T,()=>done({ok,errs,rs,rr}));
 },
 result(r,c){const all=[...r.rs,...r.rr],cost=r.rs.length&&r.rr.length?Math.round(avg(r.rs)-avg(r.rr)):null;
  const l=level(r.ok/c.goal,[{v:1.15,t:'Отлично! Мышление гибкое и быстрое.',s:'Ты переключаешься почти без потерь. Это то, что отличает адаптивное мышление.'},{v:1,t:'Хорошо! Переключение даётся легко.',s:'Посмотри на «цену переключения»: на смене правила мозг тратит лишнее время. Цель — сократить её.'},{v:.6,t:'Неплохо. Мозг цепляется за старое правило.',s:'Это нормальная инерция. Каждая тренировка ослабляет её.'},{v:0,t:'Переключение — самый трудный навык.',s:'Не гонись за скоростью: сначала точность, скорость придёт сама.'}]);
  const g=c.goal-r.ok;
  return{pass:r.ok>=c.goal,gap:`Не хватило ${g} ${plural(g,'правильного ответа','правильных ответов','правильных ответов')}`,num:r.ok,unit:'',lbl:`правильных ответов за ${c.T} секунд`,score:r.ok,low:false,txt:l.t,sci:l.s,
   stats:[[r.errs,'Ошибки'],[(all.length?(avg(all)/1000).toFixed(2):'—')+'с','На ответ'],[cost==null?'—':(cost>0?'+':'')+cost+'мс','Цена переключения'],[c.goal,'Цель уровня']]}}
,
 pv(pv){pv.innerHTML='<span class="psw"><span><small>Чётное?</small><b id="pt"></b></span><span><small>Больше 5?</small><b id="pb"></b></span></span>';
  const f=()=>{const n=1+rnd(9),t=Math.random()<.5;$('pt').textContent=t?n:'';$('pb').textContent=t?'':n;pop($(t?'pt':'pb'))};f();every(f,1300)}}});


/* Упражнение d03-words10. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:3,id:'words10',sk:'mem',title:'Запомни<br>10 слов',
 task:'Запомни слова за&nbsp;10&nbsp;секунд. Потом <b>отметь их</b> среди других.',
 L:{1:{n:10,show:10,goal:7,R:2,gt:'найти 7 слов из 10'},2:{n:15,show:15,goal:10,R:2,gt:'найти 10 слов из 15',d:'15 слов на 15 секунд. Цель — найти 10.'}},
 desc:'Кратковременная память: сколько новой информации мозг удерживает с первого раза. Это объём «рабочего стола», на котором ты думаешь.',
 skills:['Кратковременная память','Концентрация','Запоминание с первого раза'],
 why:'Имена на встрече, список покупок, цифры из разговора — всё это сначала попадает в кратковременную память. Чем она шире, тем меньше приходится переспрашивать и записывать.',
 labels:['Секунд','Найдено','Ошибки'],
 run(done,c){const W=['МОЛНИЯ','АВТОБУС','ОБЛАКО','ПРИБОЙ','ЛИМОН','ФОНАРЬ','КОРИЦА','ЗЕРКАЛО','АРХИВ','ИГЛА','ПАРУС','ВЕТЕР','КОМПАС','ПОДУШКА','ЯНТАРЬ','ГРОЗА','ЛЕСТНИЦА','МАЯК','ЧЕРНИЛА','СОВА','КАКТУС','ТРУБА','МЕТЕЛЬ','РЮКЗАК','ОРЕХ','ВОКЗАЛ','ПЕРО','ГАЛСТУК','ШАХТА','ЖЕЛУДЬ','КИСТЬ','ПЛОТИНА','ВЕДРО','ЛУНА','ЗОНТ','МОСТ','КЛЮЧ','РЕКА','СВЕЧА','ШАРФ'];
  const all=shuffle([...W]),mem=all.slice(0,c.n),dis=all.slice(c.n,c.n*2),grid=shuffle([...mem,...dis]);let ok=0,errs=0;
  $('stage').innerHTML=`<div class="gi">Запоминай</div><div class="kchips">${mem.map(w=>`<span>${w}</span>`).join('')}</div>`;
  cnt(c.show,0,0);countdown(c.show,()=>{
   $('stage').innerHTML=`<div class="gi">Отметь ${c.n} слов, которые были</div><div class="kchips pick" id="kc">${grid.map(w=>`<button>${w}</button>`).join('')}</div>`;
   $('ctrl').innerHTML='<button class="opt big wide" id="kd">Готово</button>';cnt('—',0,0);
   $('kc').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;b.disabled=true;if(mem.includes(b.textContent)){ok++;b.className='ok';SND.ok()}else{errs++;b.className='er';shake(b);SND.err()}cnt(null,ok,errs);if(ok==c.n)later(()=>done({ok,errs}),400)};
   $('kd').onclick=()=>done({ok,errs})})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Найдено ${r.ok} — нужно ${c.goal}`;x.lbl='слов найдено';return x},
 pv(pv){const W=['МОЛНИЯ','ОБЛАКО','ЛИМОН','ФОНАРЬ','КОРИЦА','АРХИВ','ПАРУС','ВЕТЕР'];let k=0;const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s" style="font-size:14px;max-width:240px">${W.map((w,i)=>`<span style="padding:6px 8px;border-radius:5px;background:${k%2&&i%3==0?'rgba(74,222,128,.3)':'rgba(255,255,255,.1)'}">${w}</span>`).join('')}</span></span>`;k++};f();every(f,1300)}}
);o.order=o.day;return o});


/* Упражнение d04-green. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:4,id:'green',sk:'spd',title:'Зелёный —<br>жми',
 task:'Жми, только когда круг <b>зелёный</b>. На&nbsp;красный — не&nbsp;нажимай.',
 L:{1:{N:30,maxE:0,trap:false,gt:'30 сигналов без ошибок'},2:{N:40,maxE:1,trap:true,gt:'40 сигналов, не больше 1 ошибки',d:'40 сигналов, и появляется жёлтый круг-ловушка: на него тоже не жми.'}},
 desc:'Скорость реакции и контроль: быстро ответить на нужный сигнал и удержаться на ненужный.',
 skills:['Скорость реакции','Контроль импульса','Устойчивое внимание'],
 why:'Быстрая реакция без контроля — это суета. Здесь мозг учится и спешить, и тормозить: ровно то, что нужно за рулём, в споре и в работе с кучей уведомлений.',
 labels:['Сигнал','Верно','Ошибки'],
 run(done,c){KIT.stream(done,Object.assign({},c,{dur:()=>650+rnd(350),gap:()=>250+rnd(500)}),{gen(){const r=Math.random();const col=r<.6?'#22c55e':c.trap&&r<.78?'#facc15':'#ef4444';return{s:`<span class="dot" style="width:140px;height:140px;background:${col}"></span>`,go:col=='#22c55e'}}});},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;x.stats=[[r.errs,'Ошибки'],[(r.rt/1000).toFixed(2).replace('.',',')+'с','Реакция']];return x},
 pv(pv){const f=()=>{const g=Math.random()<.6;pv.innerHTML=`<span class="dot" style="width:90px;height:90px;background:${g?'#22c55e':'#ef4444'}"></span>`};f();every(f,900)}}
);o.order=o.day;return o});


/* Упражнение d06-oddletter. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:6,id:'oddletter',sk:'att',title:'Найди другую<br>букву',
 task:'В сетке одна буква <b>отличается</b>. Найди её.',
 L:{1:{R:20,n:5,goal:60,limit:180,P:[['О','С'],['Б','В'],['Т','Г'],['Н','П'],['Ш','Щ'],['Р','В'],['Л','П']],gt:'20 сеток за 60 секунд'},2:{R:20,n:7,goal:90,limit:240,P:[['Е','Ё'],['И','Й'],['Ь','Ъ'],['З','Э'],['Ш','Щ'],['Ц','Щ'],['Б','Ь']],gt:'20 сеток 7×7 за 90 секунд',d:'Сетки 7×7, и буквы очень похожи. Цель — 20 сеток за 90 секунд.'}},
 desc:'Зрительный поиск: мозг сканирует однородное поле и выхватывает одну деталь, которая не такая.',
 skills:['Зрительный поиск','Внимание к деталям','Скорость сканирования'],
 why:'Опечатка в договоре, лишний ноль в счёте, не тот цвет на макете — ошибки прячутся среди одинакового. Этот навык помогает их замечать с первого взгляда.',
 labels:['Секунд','Сетка','Ошибки'],
 run(done,c){KIT.grid(done,c,{gen(){const [a,b]=shuffle([...c.P[rnd(c.P.length)]]),N=c.n*c.n,t=rnd(N);return{cols:c.n,cells:[...Array(N)].map((_,i)=>i==t?b:a),t:[t]}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 20 сеток';return x},
 pv(pv){const f=()=>{const t=rnd(25);KIT.pvGrid(pv,[...Array(25)].map((_,i)=>i==t?'Щ':'Ш'),5,[t])};f();every(f,1400)}}
);o.order=o.day;return o});


/* Упражнение d07-order. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:7,id:'order',sk:'mem',title:'Повтори<br>порядок',
 task:'Квадраты загораются по&nbsp;очереди. Нажми их <b>в&nbsp;том же порядке</b>.',
 L:{1:{R:8,goal:5,rev:false,gt:'повторить цепочку из 5'},2:{R:8,goal:5,rev:true,gt:'повторить цепочку из 5 с конца',d:'Теперь повторяй с конца: последний квадрат — первым. Цель — цепочка из 5.'}},
 desc:'Зрительно-пространственная рабочая память: удержать в голове маршрут и воспроизвести его.',
 skills:['Пространственная память','Рабочая память','Последовательность'],
 why:'Где ты оставил ключи, как пройти по незнакомому зданию, в каком порядке делать шаги инструкции — всё держится на этой памяти. Она одна из первых проседает от усталости и лучше всех отвечает на тренировку.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.seq(done,c,{n:9,cols:3,reverse:c.rev,len:(r,ok)=>Math.min(6,3+ok)})},
 result(r,c){const p=r.best>=c.goal;return{pass:p,gap:`Лучшая цепочка — ${r.best||0}, нужно ${c.goal}`,num:r.best||0,unit:'',lbl:'длина лучшей цепочки',score:r.best||0,low:false,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal,'Цель уровня']]}},
 pv(pv){let k=0;const sq=[4,0,8,2,6];const f=()=>{KIT.pvGrid(pv,Array(9).fill(''),3,[sq[k%5]]);k++};f();every(f,600)}}
);o.order=o.day;return o});


/* Упражнение d08-dots. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:8,id:'dots',sk:'spd',title:'Точки<br>за миг',
 task:'Точки мелькают на&nbsp;полсекунды. <b>Сколько их было?</b>',
 L:{1:{N:20,max:7,ms:500,goal:15,gt:'15 верных из 20'},2:{N:20,max:9,ms:300,goal:14,gt:'14 верных из 20',d:'До 9 точек, и показ всего 0,3 секунды. Цель — 14 верных из 20.'}},
 desc:'Мгновенная оценка количества: мозг «схватывает» число без подсчёта.',
 skills:['Скорость восприятия','Объём внимания','Мгновенная оценка'],
 why:'Один взгляд на очередь, парковку или слайд — и ты уже понимаешь, сколько там всего. Чем шире этот моментальный охват, тем быстрее ты ориентируешься в любой обстановке.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const n=3+rnd(c.max-2),pts=[];while(pts.length<n){const x=10+rnd(80),y=10+rnd(80);if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>16))pts.push([x,y])}
  const o=shuffle([n,n+1,n-1,n+2].filter((v,i,a)=>v>0&&a.indexOf(v)==i)).slice(0,4);while(o.length<4)o.push(o.length+n+2);
  return{s:`<div style="position:relative;width:220px;height:200px">${pts.map(p=>`<i class="dot" style="position:absolute;left:${p[0]}%;top:${p[1]}%;width:18px;height:18px;margin:-9px;background:var(--black)"></i>`).join('')}</div>`,hide:c.ms,mask:'<div style="width:220px;height:200px"></div>',o,a:o.indexOf(n),cols:4,gi:'Сколько точек?'}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{const n=3+rnd(5);pv.innerHTML=`<span style="position:relative;width:140px;height:140px;display:block">${[...Array(n)].map(()=>`<i class="dot" style="position:absolute;left:${10+rnd(80)}%;top:${10+rnd(80)}%;width:14px;height:14px;background:#fff"></i>`).join('')}</span>`};f();every(f,1100)}}
);o.order=o.day;return o});


/* Упражнение d09-reverse. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:9,id:'reverse',sk:'flx',title:'Читай<br>наоборот',
 task:'Слово написано <b>задом наперёд</b>. Выбери, какое это слово.',
 L:{1:{T:60,goal:15,long:false,gt:'15 слов за 60 секунд'},2:{T:45,goal:12,long:true,gt:'12 длинных слов за 45 секунд',d:'Длинные слова и 45 секунд. Цель — 12 верных.'}},
 desc:'Гибкость мышления: мозг ломает привычный способ чтения и собирает слово заново.',
 skills:['Гибкость мышления','Рабочая память','Работа с буквами'],
 why:'Читать мы привыкли автоматически, и этот автомат здесь мешает. Каждый раз, когда ты его обходишь, мозг тренирует умение смотреть на привычное по-новому.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const S=['ЛИСА','КОТ','ДОМ','СОН','РЕКА','ЛУНА','МОРЕ','ГОРА','СОВА','ЛАМПА','РЫБА','ЛОДКА','КНИГА','ТРАВА','ВЕТЕР','ПЕСОК','СЛОН','МОСТ','ЗИМА','ЛЕТО'],
  Lg=['ТЕЛЕФОН','КАРАНДАШ','ВЕЛОСИПЕД','ПОДСНЕЖНИК','БИБЛИОТЕКА','ХОЛОДИЛЬНИК','МАРШРУТКА','ЧЕМОДАН','КОМПЬЮТЕР','ПАРОВОЗИК','ЗЕМЛЯНИКА','ЖИРАФЕНОК','ФОТОГРАФИЯ','ШОКОЛАДКА','ПОМИДОРЫ'],W=c.long?Lg:S;
  KIT.quiz(done,c,{gen(){const o=shuffle([...W]).slice(0,4),a=rnd(4);return{s:`<span class="w">${[...o[a]].reverse().join('')}</span>`,o,a,cols:2,gi:'Что это за слово?'}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`слов за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const o=['ЛАМПА','РЕКА','ЛОДКА','ГОРА'],a=rnd(4);return{s:[...o[a]].reverse().join(''),o,a}})}}
);o.order=o.day;return o});


/* Упражнение d10-arrows. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:10,id:'arrows',sk:'att',title:'Стрелки',
 task:'Куда смотрит <b>центральная</b> стрелка? Соседи отвлекают.',
 L:{1:{N:40,goal:36,move:false,gt:'36 верных из 40'},2:{N:40,goal:35,move:true,gt:'35 верных из 40',d:'Стрелки ещё и прыгают по экрану. Цель — 35 верных из 40.'}},
 desc:'Избирательное внимание: удержать фокус на одном объекте, когда рядом всё тянет в другую сторону.',
 skills:['Избирательное внимание','Подавление помех','Скорость решения'],
 why:'Это классический тест «фланкер»: он показывает, насколько легко окружение сбивает с цели. Тренируя его, ты учишь мозг не поддаваться шуму — чужим мнениям, уведомлениям, лишним деталям.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const d=Math.random()<.5,s=Math.random()<.5?d:!d,A=x=>x?'→':'←',m=c.move?`position:relative;left:${rnd(80)-40}px;top:${rnd(60)-30}px;`:'';
  return{s:`<span style="${m}letter-spacing:.12em;font-size:3rem">${A(s)}${A(s)}${A(d)}${A(s)}${A(s)}</span>`,o:['<span style="font-size:2.2rem">←</span>','<span style="font-size:2.2rem">→</span>'],a:d?1:0,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;x.stats=[[r.errs,'Ошибки'],[(r.rt/1000).toFixed(2).replace('.',',')+'с','На ответ']];return x},
 pv(pv){KIT.pv(pv,()=>{const d=Math.random()<.5,s=Math.random()<.5,A=x=>x?'→':'←';return{s:`<span style="letter-spacing:.1em">${A(s)}${A(s)}${A(d)}${A(s)}${A(s)}</span>`,o:['←','→'],a:d?1:0}},1200)}}
);o.order=o.day;return o});


/* Упражнение d11-pairs. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:11,id:'pairs',sk:'mem',title:'Найди<br>пару',
 task:'Открывай карточки по&nbsp;две и&nbsp;находи <b>одинаковые</b>.',
 L:{1:{n:12,cols:3,goal:16,gt:'все пары за 16 ходов'},2:{n:16,cols:4,goal:24,gt:'все пары за 24 хода',d:'16 карточек. Цель — открыть все пары не больше чем за 24 хода.'}},
 desc:'Зрительная память на место: запомнить, где что лежит, и вернуться туда точно.',
 skills:['Зрительная память','Память на расположение','Стратегия'],
 why:'Знакомая с детства игра «мемори» — честная тренировка памяти. Каждый лишний ход показывает, что мозг не удержал картинку, а каждая точная пара укрепляет связь «что — где».',
 labels:['Ходы','Пары','Секунд'],
 run(done,c){const I=['apple','anchor','moon','star','leaf','key','balloon','fish','cactus','dice'].map(k=>window.DEMA_IC(k)),v=shuffle([...shuffle([...I]).slice(0,c.n/2)].flatMap(x=>[x,x]));let open=[],moves=0,pairs=0,lock=false,t0=performance.now();
  $('stage').innerHTML=`<div class="kgr kmem" id="kg" style="grid-template-columns:repeat(${c.cols},1fr);max-width:${c.cols*80}px">${v.map(()=>'<button></button>').join('')}</div>`;const B=$('kg').children;
  every(()=>cnt(null,null,Math.floor((performance.now()-t0)/1000)),500);cnt(0,0,0);
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||lock||b.classList.contains('up')||b.classList.contains('dn'))return;const i=[...B].indexOf(b);b.innerHTML=v[i];b.classList.add('up');open.push(i);
   if(open.length==2){moves++;cnt(moves);const [a,d]=open;open=[];if(v[a]==v[d]){pairs++;B[a].className=B[d].className='dn';SND.ok();cnt(null,pairs);if(pairs==c.n/2)later(()=>done({moves,time:Math.round((performance.now()-t0)/1000)}),500)}
    else{lock=true;later(()=>{B[a].className=B[d].className='';B[a].innerHTML=B[d].innerHTML='';lock=false},700)}}}},
 result(r,c){const p=r.moves<=c.goal;return{pass:p,gap:`${r.moves} ${plural(r.moves,'ход','хода','ходов')} — нужно не больше ${c.goal}`,num:r.moves,unit:'',lbl:'ходов на все пары',score:r.moves,low:true,txt:'',sci:'',stats:[[r.time+'с','Время'],[c.goal,'Цель уровня']]}},
 pv(pv){const f=()=>{const up=[rnd(12),rnd(12)];KIT.pvGrid(pv,[...Array(12)].map((_,i)=>up.includes(i)?window.DEMA_IC('star'):''),4,[])};f();every(f,900)}}
);o.order=o.day;return o});


/* Упражнение d12-bigger. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:12,id:'bigger',sk:'spd',title:'Больше —<br>меньше',
 task:'Нажми на <b>большее</b> число. Как можно быстрее.',
 L:{1:{T:60,goal:40,trick:false,gt:'40 верных за 60 секунд'},2:{T:60,goal:35,trick:true,gt:'35 верных за 60 секунд',d:'Числа разного размера: большое по виду не значит большее по значению. Цель — 35.'}},
 desc:'Скорость обработки чисел: мгновенно сравнить два значения и не перепутать.',
 skills:['Скорость обработки','Числовое чутьё','Быстрое решение'],
 why:'Цены, проценты, сроки — мы сравниваем числа весь день. Быстрое и точное сравнение экономит силы на то, что действительно требует размышлений.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){let a=10+rnd(89),b;do{b=10+rnd(89)}while(b==a);const big=a>b?0:1,sz=i=>c.trick?(((i==big)==(Math.random()<.7))?'1.4rem':'3.2rem'):'2.4rem';
  return{s:'',gi:'Какое больше?',o:[a,b].map((n,i)=>`<span style="font-size:${sz(i)};line-height:1">${n}</span>`),a:big,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const a=10+rnd(89),b=10+rnd(89);return{s:'',o:[a,b],a:a>b?0:1,cols:2}},1000)}}
);o.order=o.day;return o});


/* Упражнение d13-synonyms. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:13,id:'synonyms',sk:'flx',title:'Синонимы<br>на время',
 task:'Выбери слово <b>с&nbsp;тем же смыслом</b>.',
 L:{1:{T:60,goal:15,mix:false,gt:'15 верных за 60 секунд'},2:{T:60,goal:13,mix:true,gt:'13 верных за 60 секунд',d:'Синонимы и антонимы вперемешку: над словом написано, что искать. Цель — 13.'}},
 desc:'Словесная гибкость: быстро найти в памяти слово по смыслу и переключаться между правилами.',
 skills:['Речевая гибкость','Словарный запас','Переключение'],
 why:'Подобрать точное слово в разговоре или письме — это скорость доступа к словарю в голове. Чем она выше, тем свободнее и убедительнее ты говоришь.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const D=[['БЫСТРЫЙ','СКОРЫЙ','МЕДЛЕННЫЙ'],['УМНЫЙ','РАЗУМНЫЙ','ГЛУПЫЙ'],['СМЕЛЫЙ','ХРАБРЫЙ','ТРУСЛИВЫЙ'],['ВЕСЁЛЫЙ','РАДОСТНЫЙ','ГРУСТНЫЙ'],['БОЛЬШОЙ','ОГРОМНЫЙ','МАЛЕНЬКИЙ'],['ТИХИЙ','БЕСШУМНЫЙ','ГРОМКИЙ'],['ДРУГ','ТОВАРИЩ','ВРАГ'],['НАЧАЛО','СТАРТ','КОНЕЦ'],['ЛЁГКИЙ','ПРОСТОЙ','ТРУДНЫЙ'],['ЧИСТЫЙ','ОПРЯТНЫЙ','ГРЯЗНЫЙ'],['СТАРЫЙ','ДРЕВНИЙ','НОВЫЙ'],['ЩЕДРЫЙ','НЕЖАДНЫЙ','СКУПОЙ'],['ПРАВДА','ИСТИНА','ЛОЖЬ'],['ГОРЯЧИЙ','ЖАРКИЙ','ХОЛОДНЫЙ'],['БОГАТЫЙ','СОСТОЯТЕЛЬНЫЙ','БЕДНЫЙ'],['ТОЧНЫЙ','ВЕРНЫЙ','ОШИБОЧНЫЙ'],['КРАСИВЫЙ','ПРЕКРАСНЫЙ','УРОДЛИВЫЙ'],['ПОБЕДА','ТРИУМФ','ПОРАЖЕНИЕ'],['СИЛЬНЫЙ','МОГУЧИЙ','СЛАБЫЙ'],['ВЕЖЛИВЫЙ','УЧТИВЫЙ','ГРУБЫЙ'],['СПОКОЙНЫЙ','БЕЗМЯТЕЖНЫЙ','ТРЕВОЖНЫЙ'],['ДОРОГОЙ','ЦЕННЫЙ','ДЕШЁВЫЙ']];
  KIT.quiz(done,c,{gen(){const q=D[rnd(D.length)],ant=c.mix&&Math.random()<.5,oth=shuffle(D.filter(x=>x!==q)).slice(0,2);
   const o=shuffle([q[ant?2:1],q[ant?1:2],oth[0][1],oth[1][ant?2:1]]);
   return{gi:c.mix?(ant?'Противоположное':'Тот же смысл'):'',s:`<span class="w">${q[0]}</span>`,o,a:o.indexOf(q[ant?2:1]),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`слов за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const o=['СКОРЫЙ','МЕДЛЕННЫЙ','ТИХИЙ','ЛЁГКИЙ'];return{s:'БЫСТРЫЙ',o,a:0,cols:2}},2000)}}
);o.order=o.day;return o});


/* Упражнение d14-bluesq. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:14,id:'bluesq',sk:'att',title:'Считай синие<br>квадраты',
 task:'Посчитай только <b>синие квадраты</b>. Остальное — шум.',
 L:{1:{N:15,goal:12,move:false,gt:'12 верных из 15'},2:{N:15,goal:11,move:true,gt:'11 верных из 15',d:'Фигуры двигаются. Цель — 11 верных из 15.'}},
 desc:'Избирательное внимание: выделить из пёстрой картинки только нужное по двум признакам сразу.',
 skills:['Избирательное внимание','Фильтр отвлекающего','Точность'],
 why:'Мозг всё время получает больше, чем может обработать. Умение отфильтровать шум и видеть только важное — основа спокойной продуктивной работы.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const n=3+rnd(5),items=[];const put=(sq,col)=>items.push({sq,col});for(let i=0;i<n;i++)put(1,'#3B82F6');for(let i=0;i<5+rnd(4);i++){const t=rnd(3);put(t==0,t==0?'#E8642C':t==1?'#3B82F6':'#E8642C')}
  const pos=[];shuffle(items).forEach(()=>{let x,y,k=0;do{x=6+rnd(82);y=6+rnd(80);k++}while(k<60&&pos.some(p=>Math.abs(p[0]-x)<13&&Math.abs(p[1]-y)<14));pos.push([x,y])});
  const o=shuffle([n,n+1,n-1,n+2]).slice(0,4);
  return{gi:'Сколько синих квадратов?',s:`<div class="kfield${c.move?' mv':''}">${items.map((it,i)=>`<i style="left:${pos[i][0]}%;top:${pos[i][1]}%;background:${it.col};border-radius:${it.sq?'4px':'50%'};animation-delay:-${rnd(3000)}ms"></i>`).join('')}</div>`,o,a:o.indexOf(n),cols:4}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{pv.innerHTML=`<span style="position:relative;width:160px;height:140px;display:block">${[...Array(10)].map((_,i)=>`<i style="position:absolute;left:${rnd(85)}%;top:${rnd(85)}%;width:18px;height:18px;border-radius:${i%2?'4px':'50%'};background:${i%3?'#6ea8ff':'#E8642C'}"></i>`).join('')}</span>`};f();every(f,1300)}}
);o.order=o.day;return o});


/* Упражнение d15-digits. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:15,id:'digits',sk:'mem',title:'Цифры<br>по порядку',
 task:'Цифры появляются по&nbsp;одной. <b>Набери их</b> в&nbsp;том же порядке.',
 L:{1:{R:8,goal:6,rev:false,gt:'повторить 6 цифр'},2:{R:8,goal:5,rev:true,gt:'повторить 5 цифр с конца',d:'Набирай цифры в обратном порядке. Цель — 5 цифр.'}},
 desc:'Объём рабочей памяти: сколько элементов мозг удерживает одновременно. Это классический тест на «цифровой объём».',
 skills:['Рабочая память','Концентрация','Последовательность'],
 why:'Номер телефона, код из СМС, адрес — мы постоянно держим цифры в голове несколько секунд. Обратный порядок ещё и заставляет их перекладывать, а это уже настоящая работа мышления.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let r=0,ok=0,errs=0,best=0,sq=[],inp=[],on=false;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kst" id="ks" style="min-height:120px"></div><div class="kin" id="kin"></div>';
  $('ctrl').innerHTML='<div class="kpad" id="kp">'+'123456789'.split('').map(d=>`<button>${d}</button>`).join('')+'<button data-x="1">⌫</button><button>0</button><button data-ok="1">✓</button></div>';
  const len=()=>Math.min(8,4+ok);
  const round=()=>{if(r>=c.R){done({ok,errs,best,N:c.R});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.R);sq=[...Array(len())].map(()=>rnd(10));inp=[];on=false;$('kin').textContent='';$('kgi').textContent='Запоминай';
   sq.forEach((d,i)=>{later(()=>{$('ks').textContent=d;pop($('ks'))},400+i*900);later(()=>$('ks').textContent='',400+i*900+650)});
   later(()=>{on=true;$('kgi').innerHTML=c.rev?'Набери <b>с конца</b>':'Набери по порядку'},400+sq.length*900)};
  $('kp').onclick=e=>{const b=e.target.closest('button');if(!b||!on)return;if(b.dataset.x){inp.pop()}else if(b.dataset.ok){on=false;const want=c.rev?[...sq].reverse():sq;
    if(inp.join('')===want.join('')){ok++;best=Math.max(best,sq.length);fb('✓','var(--ok)')}else{errs++;fb('✗ было: '+want.join(' '),'var(--err)')}cnt(null,ok,errs);later(round,1100);return}else if(inp.length<10)inp.push(b.textContent);$('kin').textContent=inp.join(' ')||' '};
  later(round,300)},
 result(r,c){return{pass:r.best>=c.goal,gap:`Лучший результат — ${r.best||0} цифр, нужно ${c.goal}`,num:r.best||0,unit:'',lbl:'цифр в лучшей попытке',score:r.best||0,low:false,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal,'Цель уровня']]}},
 pv(pv){let k=0;const s='4729';const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s" style="font-size:56px">${k%5<4?s[k%5]:'?'}</span></span>`;k++};f();every(f,700)}}
);o.order=o.day;return o});


/* Упражнение d16-sameornot. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:16,id:'sameornot',sk:'spd',title:'Одинаковые<br>или нет',
 task:'Сравни две строки символов. <b>Они совпадают?</b>',
 L:{1:{T:60,n:4,goal:30,gt:'30 верных за 60 секунд'},2:{T:60,n:6,goal:25,gt:'25 верных за 60 секунд',d:'Строки по 6 символов, и отличие — всего в одном знаке. Цель — 25.'}},
 desc:'Скорость перцептивного сравнения — один из главных показателей быстроты мышления, его проверяют в тестах на скорость обработки.',
 skills:['Скорость обработки','Точность сравнения','Внимание к деталям'],
 why:'Сверить номер счёта, пароль, адрес — нужно быстро и без ошибок. Скорость такого сравнения с возрастом снижается первой, а тренировка заметно её возвращает.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const A='БВГДЖЗКЛМНПРСТ2345789%#@&';KIT.quiz(done,c,{gen(){const a=[...Array(c.n)].map(()=>A[rnd(A.length)]),b=[...a],same=Math.random()<.5;if(!same){const i=rnd(c.n);let x;do{x=A[rnd(A.length)]}while(x==a[i]);b[i]=x}
  return{s:`<span style="display:flex;flex-direction:column;gap:14px;font-family:ui-monospace,Menlo,monospace;letter-spacing:.18em;font-size:2.2rem"><span>${a.join('')}</span><span>${b.join('')}</span></span>`,o:['Совпадают','Разные'],a:same?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const s=Math.random()<.5;return{s:`<span style="font-family:monospace;letter-spacing:.15em;display:flex;flex-direction:column;gap:6px"><span>К7#Л</span><span>К7${s?'#':'%'}Л</span></span>`,o:['Совпадают','Разные'],a:s?0:1,cols:2}},1400)}}
);o.order=o.day;return o});


/* Упражнение d17-colorshape. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:17,id:'colorshape',sk:'flx',title:'Цвет<br>или форма',
 task:'Рамка подсказывает правило: <b>ФОРМА</b> или <b>ЦВЕТ</b>.',
 L:{1:{T:60,goal:30,hint:true,gt:'30 верных за 60 секунд'},2:{T:60,goal:26,hint:false,gt:'26 верных за 60 секунд',d:'Правило больше не пишется: оранжевая рамка — форма, синяя — цвет. Цель — 26.'}},
 desc:'Переключение между правилами — ключевая часть «исполнительных функций» мозга, которые управляют поведением.',
 skills:['Переключение задач','Гибкость мышления','Контроль'],
 why:'Мы весь день прыгаем между задачами, и каждое переключение стоит времени и сил. Эта тренировка уменьшает «цену переключения» — меньше устаёшь от многозадачности.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const form=Math.random()<.5,circ=Math.random()<.5,orange=Math.random()<.5,fc=form?'#E8642C':'#3B82F6';
  const sh=`<i style="display:block;width:90px;height:90px;border-radius:${circ?'50%':'8px'};background:${orange?'#f59e0b':'#8b5cf6'}"></i>`;
  return{gi:c.hint?(form?'ФОРМА':'ЦВЕТ'):'',s:`<div style="padding:22px;border:4px solid ${fc};border-radius:8px">${sh}</div>`,o:['● Круг<br><small>Жёлтый</small>','■ Квадрат<br><small>Фиолетовый</small>'],a:form?(circ?0:1):(orange?0:1),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const c=Math.random()<.5;return{s:`<span style="padding:12px;border:3px solid #E8642C;border-radius:6px;display:block"><i style="display:block;width:46px;height:46px;border-radius:${c?'50%':'6px'};background:#f59e0b"></i></span>`,o:['Круг','Квадрат'],a:c?0:1,cols:2}},1400)}}
);o.order=o.day;return o});


/* Упражнение d18-track. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:18,id:'track',sk:'att',title:'Слежка<br>за шаром',
 task:'Запомни <b>оранжевый</b> шар. Он станет серым и&nbsp;поедет вместе с&nbsp;другими. Найди его.',
 L:{1:{R:10,n:8,t:1,sec:6,sp:1,goal:8,decoy:false,gt:'8 из 10 раундов'},2:{R:10,n:8,t:2,sec:6,sp:1.5,goal:7,decoy:false,gt:'7 из 10 раундов',d:'Следить нужно за двумя шарами, и они быстрее. Цель — 7 раундов из 10.'}},
 desc:'Распределённое внимание: удерживать фокус сразу на движущемся объекте среди одинаковых.',
 skills:['Распределённое внимание','Слежение','Устойчивость фокуса'],
 why:'Так работает внимание на дороге, в толпе, в спортивной игре: глаз ведёт цель, пока вокруг всё движется. Тест «множественного слежения» используют в спорте и авиации.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.track(done,c)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){pv.innerHTML='<span style="position:relative;width:200px;height:150px;display:block" id="pvt"></span>';const P=$('pvt');const b=[...Array(6)].map((_,i)=>({x:20+rnd(160),y:20+rnd(110),a:Math.random()*6.3}));
  P.innerHTML=b.map((o,i)=>`<i style="position:absolute;width:22px;height:22px;margin:-11px;border-radius:50%;background:${i==0?'#E8642C':'rgba(255,255,255,.55)'}"></i>`).join('');const E=[...P.children];
  every(()=>b.forEach((o,i)=>{o.x+=Math.cos(o.a)*2;o.y+=Math.sin(o.a)*2;if(o.x<12||o.x>188)o.a=Math.PI-o.a;if(o.y<12||o.y>138)o.a=-o.a;E[i].style.left=o.x+'px';E[i].style.top=o.y+'px'}),40)}}
);o.order=o.day;return o});


/* Упражнение d20-letterword. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:20,id:'letterword',sk:'spd',title:'Слова<br>на букву',
 task:'Жми, только если слово начинается на&nbsp;<b>«П»</b>.',
 L:{1:{N:40,dur:1100,maxE:0,two:false,gt:'40 слов без ошибок'},2:{N:40,dur:1000,maxE:1,two:true,gt:'40 слов, не больше 1 ошибки',d:'Теперь две буквы: жми на «П» и на «М». Не больше 1 ошибки.'}},
 desc:'Скорость чтения и решения: мозг узнаёт слово с одного взгляда и сразу проверяет его по правилу.',
 skills:['Скорость чтения','Быстрое решение','Контроль'],
 why:'Быстро пробежать глазами список, заголовки, чат и выцепить нужное — навык, который экономит часы. Здесь он тренируется в чистом виде.',
 labels:['Слово','Верно','Ошибки'],
 run(done,c){const Y=['ПАРК','ПОЛЕ','ПЕСНЯ','ПИРОГ','ПОЕЗД','ПЛЯЖ','ПЕРО','ПТИЦА','ПОЧТА','ПЛИТА'],M=['МОРЕ','МЁД','МОСТ','МАСКА','МЕЛ','МУЗЕЙ','МЯЧ','МИР'],N=['РЕКА','ЛАМПА','ВАЗА','КОТ','БАНК','ДОМ','СОК','ГОРА','ТОРТ','ЛЕС','ЗОНТ','ЧАЙ','ШАРФ','НОС','ФОН','ВОЛК','БЫК','РОЗА','ЛУК','КИНО'];
  KIT.stream(done,c,{gen(){const r=Math.random();const w=r<.3?Y[rnd(Y.length)]:c.two&&r<.5?M[rnd(M.length)]:N[rnd(N.length)];return{s:`<span class="w" style="font-size:2.8rem">${w}</span>`,go:w[0]=='П'||(c.two&&w[0]=='М')}}})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){KIT.pv(pv,()=>{const w=['ПАРК','РЕКА','ПОЛЕ','ЛАМПА'][rnd(4)];return{s:w,o:['Жми!'],a:w[0]=='П'?0:-1,cols:1}},900)}}
);o.order=o.day;return o});


/* Упражнение d22-flashes. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:22,id:'flashes',sk:'att',title:'Считай<br>вспышки',
 task:'Считай, сколько раз мигнёт <b>синяя</b> лампа. Числа рядом мешают.',
 L:{1:{N:10,two:false,goal:8,gt:'8 верных из 10'},2:{N:10,two:true,goal:7,gt:'7 верных из 10',d:'Две лампы: считай обе и выбери пару чисел. Цель — 7 из 10.'}},
 desc:'Устойчивое внимание и счёт в уме при помехах: удерживать счёт, пока перед глазами мелькают чужие числа.',
 skills:['Устойчивое внимание','Рабочая память','Защита от помех'],
 why:'Отвлекающие числа здесь — это то, что в жизни делают звонки и разговоры рядом. Тренировка учит не терять нить, когда мир шумит.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const a=3+rnd(5),b=3+rnd(5);let o,ans;
  if(c.two){o=shuffle([[a,b],[a+1,b],[a,b-1],[a-1,b+1]].map(p=>p.join(' и ')));ans=o.indexOf(a+' и '+b)}else{o=shuffle([a,a+1,a-1,a+2]);ans=o.indexOf(a)}
  return{gi:c.two?'Синяя и оранжевая':'Синяя лампа',s:'<div style="display:flex;flex-direction:column;align-items:center"><div class="klamps"><i id="la"></i>'+(c.two?'<i id="lb" class="o"></i>':'')+'</div><div class="knoise" id="ln"></div></div>',o,a:ans,cols:2,
   play(cb){const ev=[];for(let i=0;i<a;i++)ev.push('la');if(c.two)for(let i=0;i<b;i++)ev.push('lb');shuffle(ev);let t=500;
    ev.forEach(id=>{later(()=>{$(id)?.classList.add('on');SND.tick()},t);later(()=>$(id)?.classList.remove('on'),t+220);t+=500+rnd(350)});
    for(let x=300;x<t;x+=380)later(()=>{if($('ln'))$('ln').textContent=rnd(10)},x);later(()=>{if($('ln'))$('ln').textContent='';cb()},t+300)}}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){pv.innerHTML='<span class="klamps"><i id="pla"></i></span>';const L=$('pla');every(()=>{L.classList.add('on');later(()=>L.classList.remove('on'),250)},700)}}
);o.order=o.day;return o});


/* Упражнение d23-where. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:23,id:'where',sk:'mem',title:'Где что<br>лежало',
 task:'Запомни, <b>где лежат</b> предметы. Потом ответь, что было в клетке.',
 L:{1:{N:10,n:4,show:3000,goal:8,gt:'8 из 10'},2:{N:10,n:6,show:2500,goal:7,gt:'7 из 10',d:'6 предметов, и времени меньше. Цель — 7 из 10.'}},
 desc:'Память «что — где»: связка предмета и места, на которой держится ориентирование в пространстве.',
 skills:['Пространственная память','Ассоциации','Внимание'],
 why:'Где стоит машина, на какой полке лежит книга, где на странице был нужный абзац — эта память работает постоянно. Связывать предмет с местом мозг учится быстрее всего именно так.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const I=['apple','key','clock','phones','book','cup','umbrella','house','pencil','glasses','flower','ball'].map(k=>window.DEMA_IC(k));
  KIT.quiz(done,c,{gen(){const it=shuffle([...I]).slice(0,c.n),pos=shuffle([...Array(9).keys()]).slice(0,c.n),ask=rnd(c.n);const o=shuffle([it[ask],...shuffle(it.filter((_,i)=>i!=ask)).slice(0,2),I.find(x=>!it.includes(x))]);
   const cell=(show)=>`<div class="kgr" style="grid-template-columns:repeat(3,1fr);max-width:230px;pointer-events:none">${[...Array(9)].map((_,i)=>{const j=pos.indexOf(i);return `<button style="font-size:2rem;${!show&&i==pos[ask]?'outline:3px solid var(--orange)':''}">${show&&j>=0?it[j]:!show&&i==pos[ask]?'?':''}</button>`}).join('')}</div>`;
   return{gi:'Запоминай',s:cell(true),o,a:o.indexOf(it[ask]),cols:4,play(cb){later(()=>{$('ks').innerHTML=cell(false);$('kgi').textContent='Что было здесь?';cb()},c.show)}}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{const p=shuffle([...Array(9).keys()]).slice(0,4);KIT.pvGrid(pv,[...Array(9)].map((_,i)=>{const j=p.indexOf(i);return j>=0?['apple','key','clock','cup'].map(k=>window.DEMA_IC(k))[j]:''}),3,[])};f();every(f,1500)}}
);o.order=o.day;return o});


/* Упражнение d24-buildword. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:24,id:'buildword',sk:'spd',title:'Собери<br>слово',
 task:'Из букв <b>собери слово</b>. Как можно быстрее.',
 L:{1:{T:60,goal:10,long:false,gt:'10 слов за 60 секунд'},2:{T:60,goal:7,long:true,gt:'7 слов за 60 секунд',d:'Слова из 5–6 букв. Цель — 7 слов за 60 секунд.'}},
 desc:'Скорость словесного мышления: увидеть в хаосе букв знакомый образ и быстро его собрать.',
 skills:['Речевая скорость','Работа с буквами','Сообразительность'],
 why:'Анаграммы задействуют словарь, внимание и рабочую память одновременно. Это быстрый способ разогреть «речевой» мозг перед разговором или текстом.',
 labels:['Секунд','Слова','Ошибки'],
 run(done,c){const S=['КОТ','ДОМ','ЛЕС','СОК','МЯЧ','ЛУНА','РЕКА','СОВА','ГОРА','ЛИСА','РОЗА','ЗИМА','ЛЕТО','НОТА','ПИР','ЧАЙ','СЫР','ДУБ'],Lg=['ЛАМПА','ЗЕБРА','КНИГА','ТРАВА','ВЕТЕР','ПЕСОК','СТОЛИК','ОБЛАКО','ЯБЛОКО','ДОРОГА','КАРТА','ШАПКА','РАКЕТА','МОНЕТА','ПАРУС'],W=c.long?Lg:S;
  let ok=0,errs=0,w='',pos=0;$('stage').innerHTML='<div class="gi">Собери слово</div><div class="kin" id="kin" style="font-size:2.2rem;min-height:1.4em"></div><div class="kchips" id="kc" style="margin-top:22px"></div>';
  const next=()=>{w=W[rnd(W.length)];pos=0;let l;do{l=shuffle([...w])}while(l.join('')==w);$('kin').textContent=' ';$('kc').innerHTML=l.map(x=>`<button style="font-size:1.6rem;min-width:56px;padding:14px 0">${x}</button>`).join('')};
  $('kc').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.textContent==w[pos]){pos++;b.disabled=true;b.className='ok';$('kin').textContent=w.slice(0,pos);if(pos==w.length){ok++;cnt(null,ok);fb('✓','var(--ok)');later(next,350)}}else{errs++;shake(b);cnt(null,null,errs);SND.err()}};
  cnt(c.T,0,0);countdown(c.T,()=>done({ok,errs}));next()},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Собрано ${r.ok} — нужно ${c.goal}`;x.lbl=`слов за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'С · О · В · А',o:['СОВА'],a:0,cols:1}),2000)}}
);o.order=o.day;return o});


/* Упражнение d25-arrowrev. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:25,id:'arrowrev',sk:'flx',title:'Стрелка<br>наоборот',
 task:'<b>Оранжевая</b> стрелка — жми туда же. <b>Синяя</b> — в&nbsp;обратную сторону.',
 L:{1:{N:40,goal:34,hide:0,gt:'34 верных из 40'},2:{N:40,goal:32,hide:900,gt:'32 верных из 40',d:'Цвет меняется чаще, и стрелка исчезает быстрее. Цель — 32 верных из 40.'}},
 desc:'Гибкость правил: мозг держит два противоположных ответа и выбирает нужный по цвету.',
 skills:['Переключение правил','Контроль импульса','Скорость'],
 why:'Жать туда, куда показывают, — автоматизм. Синяя стрелка заставляет его ломать. Это и есть тренировка самоконтроля: делать не первое, а правильное.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const r=Math.random()<.5,blue=Math.random()<.5;return{s:`<span style="font-size:6rem;color:${blue?'#3B82F6':'#E8642C'}">${r?'→':'←'}</span>`,hide:c.hide||0,o:['<span style="font-size:2.2rem">←</span>','<span style="font-size:2.2rem">→</span>'],a:(r!=blue)?1:0,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){KIT.pv(pv,()=>{const r=Math.random()<.5,b=Math.random()<.5;return{s:`<span style="font-size:52px;color:${b?'#6ea8ff':'#E8642C'}">${r?'→':'←'}</span>`,o:['←','→'],a:(r!=b)?1:0,cols:2}},1200)}}
);o.order=o.day;return o});


/* Упражнение d26-findk. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:26,id:'findk',sk:'att',title:'Найди<br>все К',
 task:'Отметь <b>все буквы К</b> в таблице. Другие буквы не трогай.',
 L:{1:{R:3,n:6,k:8,T:['К'],goal:30,maxE:0,limit:120,gt:'3 таблицы за 30 секунд без ошибок'},2:{R:3,n:6,k:10,T:['К','Н'],goal:40,maxE:0,limit:150,gt:'3 таблицы за 40 секунд без ошибок',d:'Ищи сразу две буквы: К и Н. Цель — 40 секунд без ошибок.'}},
 desc:'Корректурная проба — классический тест внимания: быстро и без пропусков найти все нужные знаки.',
 skills:['Концентрация','Точность','Зрительный поиск'],
 why:'Этим тестом десятилетиями проверяют внимательность. Он учит не пропускать и не ошибаться — навык, без которого не обходится ни одна проверка документа.',
 labels:['Секунд','Таблица','Ошибки'],
 run(done,c){const O='АБВГДЕЖЗИЛМОПРСТУХЧЯ';KIT.grid(done,c,{gen(){const N=c.n*c.n,t=shuffle([...Array(N).keys()]).slice(0,c.k);return{cols:c.n,cells:[...Array(N)].map((_,i)=>t.includes(i)?c.T[rnd(c.T.length)]:O[rnd(O.length)]),t,gi:n=>`Осталось: <b>${c.k-n}</b>`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 3 таблицы';return x},
 pv(pv){const f=()=>{const t=shuffle([...Array(25).keys()]).slice(0,5);KIT.pvGrid(pv,[...Array(25)].map((_,i)=>t.includes(i)?'К':'АБВГДЕЖЗИЛМОПРС'[rnd(15)]),5,t.slice(0,rnd(5)))};f();every(f,1200)}}
);o.order=o.day;return o});


/* Упражнение d27-shapes. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:27,id:'shapes',sk:'mem',title:'Порядок<br>фигур',
 task:'Фигуры показали по&nbsp;очереди. <b>Расставь их</b> в&nbsp;том же порядке.',
 L:{1:{R:10,n:5,goal:8,gt:'8 из 10 раундов'},2:{R:10,n:7,goal:7,gt:'7 из 10 раундов',d:'7 фигур. Цель — 7 раундов из 10.'}},
 desc:'Память на последовательность: удержать не только что было, но и в каком порядке.',
 skills:['Последовательная память','Рабочая память','Внимание'],
 why:'Порядок шагов в рецепте, инструкции, маршруте — это память на последовательность. Она лежит в основе любого навыка, который состоит из шагов.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const S=['●','■','▲','◆','★','✚','⬟','♥','☾'];let r=0,ok=0,errs=0,sq=[],pos=0,on=false;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kst" id="ks" style="min-height:110px;font-size:5rem;color:var(--orange)"></div><div class="kin" id="kin" style="letter-spacing:.1em;color:var(--orange)"></div>';$('ctrl').innerHTML='<div class="opts" id="ko" style="grid-template-columns:repeat(4,1fr)"></div>';
  const round=()=>{if(r>=c.R){done({ok,errs,N:c.R});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.R);sq=shuffle([...S]).slice(0,c.n);pos=0;on=false;$('kin').textContent='';$('ko').innerHTML='';$('kgi').textContent='Запоминай';
   sq.forEach((x,i)=>{later(()=>{$('ks').textContent=x;pop($('ks'))},300+i*800);later(()=>$('ks').textContent='',300+i*800+600)});
   later(()=>{on=true;$('kgi').textContent='Нажимай по порядку';$('ko').innerHTML=shuffle([...sq]).map(x=>`<button class="opt big" style="font-size:1.8rem">${x}</button>`).join('')},300+c.n*800)};
  $('ko').onclick=e=>{const b=e.target.closest('button');if(!b||!on||b.disabled)return;if(b.textContent==sq[pos]){pos++;b.disabled=true;b.classList.add('ok');$('kin').textContent=sq.slice(0,pos).join(' ');if(pos==sq.length){on=false;ok++;fb('✓','var(--ok)');cnt(null,ok);later(round,700)}}
   else{on=false;errs++;b.classList.add('err');fb('✗ было: '+sq.join(' '),'var(--err)');cnt(null,null,errs);later(round,1400)}};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){let k=0;const s=['●','■','▲','◆','★'];const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s" style="font-size:60px;color:#E8642C">${s[k%5]}</span></span>`;k++};f();every(f,700)}}
);o.order=o.day;return o});


/* Упражнение d28-oddword. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:28,id:'oddword',sk:'flx',title:'Найди<br>лишнее',
 task:'Одно слово <b>не&nbsp;подходит</b> к остальным. Найди его.',
 L:{1:{T:60,goal:12,hard:false,gt:'12 верных за 60 секунд'},2:{T:60,goal:9,hard:true,gt:'9 верных за 60 секунд',d:'Связи неочевидные: ищи общий признак глубже. Цель — 9 верных.'}},
 desc:'Абстрактное мышление: увидеть общий признак у группы и заметить то, что из неё выпадает.',
 skills:['Категоризация','Абстрактное мышление','Скорость рассуждения'],
 why:'Группировать и находить закономерности — основа понимания. Так мозг упорядочивает информацию: письма, задачи, идеи.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const E=[['ЯБЛОКО','ГРУША','СЛИВА','МОРКОВЬ'],['КОШКА','СОБАКА','ХОМЯК','ВОРОБЕЙ'],['СТОЛ','СТУЛ','ШКАФ','ЛОЖКА'],['КРАСНЫЙ','СИНИЙ','ЗЕЛЁНЫЙ','БОЛЬШОЙ'],['ЛЕТО','ЗИМА','ОСЕНЬ','МАЙ'],['РЕКА','ОЗЕРО','МОРЕ','ГОРА'],['ГИТАРА','СКРИПКА','АРФА','БАРАБАН'],['ПАРИЖ','БЕРЛИН','РИМ','ИСПАНИЯ'],['РОЗА','ТЮЛЬПАН','РОМАШКА','ДУБ'],['МОЛОТОК','ПИЛА','ОТВЁРТКА','КАСТРЮЛЯ'],['ВРАЧ','УЧИТЕЛЬ','ПОВАР','БОЛЬНИЦА'],['САМОЛЁТ','ПОЕЗД','АВТОБУС','ДОРОГА'],['ЧАЙ','КОФЕ','СОК','ХЛЕБ'],['ДВА','ПЯТЬ','СЕМЬ','МНОГО'],['ОКУНЬ','ЩУКА','КАРП','ДЕЛЬФИН']],
  Hd=[['ЧАСЫ','КОМПАС','ТЕРМОМЕТР','КОЛЬЦО'],['МОРЕ','ДЕНЬГИ','ТЕЛЕФОН','ДЕРЕВО'],['ПТИЦА','САМОЛЁТ','БАБОЧКА','РЫБА'],['ЗЕРКАЛО','ВОДА','СТЕКЛО','КАМЕНЬ'],['ЭХО','ТЕНЬ','ОТРАЖЕНИЕ','ГОЛОС'],['СОЛЬ','САХАР','ПЕСОК','МУКА'],['МЕСЯЦ','НЕДЕЛЯ','ЧАС','КАЛЕНДАРЬ'],['КИТ','АКУЛА','ДЕЛЬФИН','ТЮЛЕНЬ'],['ГЛАЗ','УХО','НОС','ВОЛОС'],['ПЕРО','КИСТЬ','КАРАНДАШ','БУМАГА'],['ВЕСЫ','ЛИНЕЙКА','ЧАСЫ','ЗОНТ'],['ДОЖДЬ','СНЕГ','ГРАД','ВЕТЕР']],L=c.hard?Hd:E;
  KIT.quiz(done,c,{gen(){const q=L[rnd(L.length)],o=shuffle([...q]);return{s:'',gi:'Что лишнее?',o,a:o.indexOf(q[3]),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const o=['ЯБЛОКО','ГРУША','МОРКОВЬ','СЛИВА'];return{s:'',o,a:2,cols:2}},2000)}}
);o.order=o.day;return o});


/* Упражнение d29-seven. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:29,id:'seven',sk:'spd',title:'Поймай<br>семёрку',
 task:'Числа бегут по&nbsp;экрану. Жми, как только увидишь <b>7</b>.',
 L:{1:{N:40,dur:900,maxE:0,two:false,gt:'все семёрки, без ложных нажатий'},2:{N:40,dur:800,maxE:1,two:true,gt:'все 7 и 9, не больше 1 ошибки',d:'Лови и 7, и 9. Не больше 1 ошибки.'}},
 desc:'Бдительность: долго ждать редкий сигнал и не пропустить его, когда он наконец появится.',
 skills:['Бдительность','Скорость реакции','Контроль'],
 why:'Ждать важного и не прозевать — трудная задача для мозга: внимание «засыпает» на однообразии. Это тренировка того самого внимания, которое нужно в долгой рутинной работе.',
 labels:['Число','Верно','Ошибки'],
 run(done,c){KIT.stream(done,Object.assign({},c,{gap:120}),{gen(){const t=Math.random()<.25;let n;if(t)n=c.two&&Math.random()<.5?9:7;else do{n=rnd(10)}while(n==7||(c.two&&n==9));
  return{s:`<span style="font-size:6rem;position:relative;left:${rnd(160)-80}px;top:${rnd(80)-40}px">${n}</span>`,go:t}}})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
  pv(pv){const f=()=>{const n=Math.random()<.3?7:rnd(7);pv.innerHTML=`<span class="kpv"><span class="s" style="font-size:64px;${n==7?'color:#4ade80':''}">${n}</span></span>`};f();every(f,600)}}
);o.order=o.day;return o});


/* Упражнение d30-control. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:30,id:'control30',sk:'att',one:true,title:'Контрольный<br>тест',
 task:'Месяц позади. 4 мини-упражнения по&nbsp;30 секунд — <b>сравни себя с&nbsp;началом</b>.',
 L:{1:{gt:'пройти 4 части теста'},2:{gt:'пройти 4 части теста'}},
 desc:'Контрольный замер четырёх направлений: внимание, гибкость, память и скорость. Те же задания, что и в прошлый раз, — поэтому рост видно честно.',
 skills:['Внимание','Гибкость','Память','Скорость'],
 why:'Тренировка работает, когда видно результат. Контрольный тест сравнивает тебя с тобой: никаких средних по больнице, только твой собственный путь.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.control(done,c,30)},
 result(r,c){return{pass:true,gap:'',num:'4',unit:'/4',lbl:'части пройдены',score:4,low:false,txt:'',sci:'',stats:[['4','Части'],['30с','Каждая']]}},
 pv(pv){KIT.pvGrid(pv,['1','С','2',window.DEMA_IC('bolt')],2,[0,3])}}
);o.order=o.day;return o});


/* Упражнение d31-notblue. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:31,id:'notblue',sk:'flx',title:'Кроме синего<br>круга',
 task:'Жми на каждую фигуру. Только <b>синий круг</b> пропускай.',
 L:{1:{N:60,dur:800,maxE:3,gt:'60 фигур, не больше 3 ошибок'},2:{N:60,dur:600,maxE:3,rare:true,gt:'60 быстрых фигур, не больше 3 ошибок',d:'Фигуры быстрее, а синий круг появляется реже — палец привыкает жать. Не больше 3 ошибок.'}},
 desc:'Тормозной контроль в чистом виде: остановить действие, которое уже вошло в привычку.',
 skills:['Контроль импульса','Устойчивое внимание','Самоконтроль'],
 why:'Когда ты много раз подряд делаешь одно и то же, мозг переходит на автопилот. Этот тест учит вовремя замечать исключение — и не нажать «отправить», «купить», «согласен» по инерции.',
 labels:['Фигура','Верно','Ошибки'],
 run(done,c){const C=['#E8642C','#22c55e','#8b5cf6','#3B82F6'];KIT.stream(done,Object.assign({},c,{gap:150}),{gen(){const nogo=Math.random()<(c.rare?.12:.22);let col,circ;if(nogo){col='#3B82F6';circ=true}else do{col=C[rnd(4)];circ=Math.random()<.5}while(col=='#3B82F6'&&circ);
  return{s:`<i style="display:block;width:130px;height:130px;background:${col};border-radius:${circ?'50%':'10px'}"></i>`,go:!nogo}},missTxt:'✗ надо было нажать'})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){const C=['#E8642C','#4ade80','#b794ff','#6ea8ff'];const f=()=>{const i=rnd(4),c=Math.random()<.5;pv.innerHTML=`<i style="display:block;width:80px;height:80px;background:${C[i]};border-radius:${c?'50%':'8px'}"></i>`};f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d32-redblack. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:32,id:'redblack',sk:'att',title:'Красно-чёрная<br>таблица',
 task:'Чёрные числа — <b>по возрастанию</b>, красные — <b>по убыванию</b>. По очереди: 1 чёрная, 12 красная, 2 чёрная…',
 L:{1:{n:5,goal:120,limit:300,gt:'вся таблица за 2 минуты'},2:{n:7,goal:240,limit:420,gt:'таблица 7×7 за 4 минуты',d:'Таблица 7×7. Цель — пройти её за 4 минуты.'}},
 desc:'Таблица Горбова–Шульте: переключение внимания между двумя рядами, которые идут навстречу друг другу.',
 skills:['Переключение внимания','Рабочая память','Концентрация'],
 why:'Держать в голове два счёта и чередовать их — это то, что происходит, когда ведёшь два дела сразу. Таблица честно показывает, сколько стоит каждое переключение.',
 labels:['Секунд','Шаг','Ошибки'],
 run(done,c){const N=c.n*c.n,nb=Math.ceil(N/2),nr=N-nb;const items=[...Array(nb)].map((_,i)=>({v:i+1,r:0})).concat([...Array(nr)].map((_,i)=>({v:i+1,r:1})));const g=shuffle([...items]);
  const ord=[];let b=1,r=nr;while(ord.length<N){if(b<=nb){const v=b++;ord.push(g.findIndex(x=>!x.r&&x.v==v))}if(r>=1){const v=r--;ord.push(g.findIndex(x=>x.r&&x.v==v))}}
  KIT.grid(done,Object.assign({R:1},c),{gen(){return{cols:c.n,cells:g.map(x=>x.v),st:g.map(x=>x.r?'color:#dc2626':''),t:ord,ordered:true,gi:k=>k>=N?'':`Нажми <b style="color:${g[ord[k]].r?'#dc2626':'var(--black)'}">${g[ord[k]].v}</b>`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на всю таблицу';return x},
 pv(pv){const v=shuffle([...Array(16)].map((_,i)=>i));KIT.pvGrid(pv,v.map(i=>`<span style="color:${i%2?'#ff8a80':'#fff'}">${(i>>1)+1}</span>`),4,[])}}
);o.order=o.day;return o});


/* Упражнение d33-wordpairs. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:33,id:'wordpairs',sk:'mem',title:'Пары<br>слов',
 task:'Запомни пары слов, например ОКНО&nbsp;— ЛЕС. Потом по&nbsp;первому слову <b>выбери второе</b>.',
 L:{1:{n:6,show:30,goal:4,gt:'4 пары из 6'},2:{n:10,show:40,goal:7,gt:'7 пар из 10',d:'10 пар на 40 секунд. Цель — 7 верных.'}},
 desc:'Ассоциативная память: связать два случайных понятия и вспомнить одно по другому.',
 skills:['Ассоциативная память','Воображение','Запоминание'],
 why:'Имя и лицо, слово и перевод, пароль и сайт — вся «парная» информация держится на ассоциациях. Совет: представь оба предмета в одной смешной картинке, так запоминается в разы лучше.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const A=['ОКНО','ЛЕС','КОТ','ЧАЙНИК','МОСТ','РАКЕТА','ЗОНТ','ПИРОГ','ЛАМПА','КЛЮЧ','ШАРФ','ГИТАРА','МЯЧ','ОБЛАКО','САПОГ','КОМПАС','ЯБЛОКО','БАРАБАН','СВЕЧА','ПАРУС','ПЕРО','ЖИРАФ','ВЕДРО','КОРОНА'];const w=shuffle([...A]).slice(0,c.n*2),P=[...Array(c.n)].map((_,i)=>[w[2*i],w[2*i+1]]);let ok=0,errs=0,k=0;
  $('stage').innerHTML=`<div class="gi">Запоминай пары</div><div class="kpairs">${P.map(p=>`<div><span>${p[0]}</span>—<span>${p[1]}</span></div>`).join('')}</div>`;cnt(c.show,0,0);
  const ask=shuffle([...P]);const next=()=>{if(k>=ask.length){done({ok,errs,N:c.n});return}const p=ask[k++];const o=shuffle([p[1],...shuffle(P.filter(x=>x!==p)).slice(0,3).map(x=>x[1])]);
   $('stage').innerHTML=`<div class="gi">Пара для слова</div><div class="ks"><span class="w">${p[0]}</span></div>`;$('ctrl').innerHTML=`<div class="opts">${o.map(x=>`<button class="opt big">${x}</button>`).join('')}</div>`;cnt(`${k}/${c.n}`);
   $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.textContent==p[1]){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');fb('✗ '+p[0]+' — '+p[1],'var(--err)')}cnt(null,ok,errs);$('ctrl').querySelector('.opts').onclick=null;later(next,700)}};
  countdown(c.show,()=>{bar(1);next()})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${c.n} — нужно ${c.goal}`;x.lbl=`пар из ${c.n}`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'<span style="font-size:22px">ОКНО — ЛЕС</span>',o:['ЛЕС','МОСТ','ЗОНТ'],a:0,cols:3}),2000)}}
);o.order=o.day;return o});


/* Упражнение d34-cipher. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:34,id:'cipher',sk:'spd',title:'Шифр',
 task:'Сверху ключ: значок&nbsp;— цифра. <b>Набирай цифру</b> для каждого значка.',
 L:{1:{T:90,n:6,goal:25,swap:false,gt:'25 верных за 90 секунд'},2:{T:90,n:9,goal:25,swap:true,gt:'25 верных за 90 секунд',d:'9 значков, и ключ меняется каждые 30 секунд. Цель — 25.'}},
 desc:'Тест «символ — цифра» — один из самых чувствительных к скорости мышления. Его используют в нейропсихологии, чтобы оценить быстроту обработки информации.',
 skills:['Скорость обработки','Зрительная память','Внимание'],
 why:'Перекодировать одно в другое — базовая операция мозга: перевод, чтение схем, работа с таблицами. Чем быстрее она, тем легче даётся любая «бумажная» работа.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const S=['★','●','▲','◆','✚','♥','☾','■','✿'];let key,t0=performance.now(),last=-1;const mk=()=>{const sy=shuffle([...S]).slice(0,c.n);key=sy.map((s,i)=>[s,i+1])};mk();
  KIT.quiz(done,c,{gen(){if(c.swap){const p=Math.floor((performance.now()-t0)/30000);if(p!=last){if(last>=0)mk();last=p}}const k=key[rnd(c.n)];
   return{gi:`<div class="kkey">${key.map(([s,d])=>`<span><b>${s}</b>${d}</span>`).join('')}</div>`,s:`<span style="font-size:4.4rem;color:var(--orange)">${k[0]}</span>`,o:key.map(x=>x[1]),a:k[1]-1,cols:c.n>6?5:3}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const i=rnd(4);return{s:`<span style="font-size:15px;display:flex;gap:8px">★1 ●2 ▲3 ◆4</span><span style="font-size:44px;color:#E8642C">${'★●▲◆'[i]}</span>`,o:[1,2,3,4],a:i,cols:4}},1300)}}
);o.order=o.day;return o});


/* Упражнение d35-stopsignal. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:35,id:'stopsignal',sk:'flx',title:'Стоп-<br>сигнал',
 task:'Жми, куда смотрит стрелка. Но если она <b>стала красной</b> — не&nbsp;жми.',
 L:{1:{N:40,goal:32,maxR:2,delay:220,gt:'32 верных, не больше 2 нажатий на красную'},2:{N:40,goal:30,maxR:2,delay:380,gt:'30 верных, не больше 2 нажатий на красную',d:'Красный появляется позже — остановиться труднее. Цель — 30 верных.'}},
 desc:'Тест «стоп-сигнал»: остановить действие, которое уже началось. Это самая трудная форма самоконтроля.',
 skills:['Остановка действия','Самоконтроль','Скорость'],
 why:'Передумать на полпути — сказать «стоп» себе, когда слово уже готово сорваться, а рука тянется к кнопке. Мозг тренирует это так же, как мышцу.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let k=0,ok=0,red=0,errs=0,q=null;$('stage').innerHTML='<div class="kst" id="ks"></div>';$('ctrl').innerHTML='<div class="opts"><button class="opt big" data-d="0" style="font-size:2.2rem">←</button><button class="opt big" data-d="1" style="font-size:2.2rem">→</button></div>';
  const next=()=>{if(k>=c.N){done({ok,errs,red,N:c.N});return}k++;cnt(k);bar(1-k/c.N);const d=Math.random()<.5,stop=Math.random()<.25;q={d,stop,red:false,ans:false};
   $('ks').innerHTML=`<span id="kar" style="font-size:6rem;color:var(--black)">${d?'→':'←'}</span>`;pop($('ks'));
   if(stop)later(()=>{if(q&&!q.ans){q.red=true;$('kar').style.color='#dc2626'}},c.delay);
   later(()=>{if(q&&!q.ans){if(q.stop){ok++;fb('✓ остановился','var(--ok)')}else{errs++;fb('✗ не успел','var(--err)')}cnt(null,ok,errs)}q=null;$('ks').innerHTML='';later(next,300)},1100)};
  $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b||!q||q.ans)return;q.ans=true;
   if(q.stop){red++;errs++;b.classList.add('err');fb('✗ стрелка была красной','var(--err)')}else if(+b.dataset.d==q.d){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');fb('✗','var(--err)')}
   cnt(null,ok,errs);later(()=>b.classList.remove('ok','err'),200)};cnt(1,0,0);later(next,500)},
 result(r,c){const p=r.ok>=c.goal&&r.red<=c.maxR;return{pass:p,gap:r.red>c.maxR?`Нажатий на красную: ${r.red} — можно не больше ${c.maxR}`:`Верно ${r.ok} — нужно ${c.goal}`,num:r.ok,unit:'',lbl:'верных нажатий',score:r.ok,low:false,txt:'',sci:'',stats:[[r.red,'На красную'],[c.goal,'Цель уровня']]}},
 pv(pv){const f=()=>{const r=Math.random()<.3;pv.innerHTML=`<span style="font-size:64px;color:#fff">→</span>`;if(r)later(()=>{const s=pv.querySelector('span');if(s)s.style.color='#ff6b5b'},300)};f();every(f,1100)}}
);o.order=o.day;return o});


/* Упражнение d36-diff. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:36,id:'diff',sk:'att',title:'Найди<br>отличие',
 task:'Две картинки почти одинаковые. Нажми на&nbsp;клетку, <b>которая отличается</b>.',
 L:{1:{R:10,n:4,goal:120,limit:300,gt:'10 узоров за 2 минуты'},2:{R:10,n:6,goal:150,limit:360,gt:'10 узоров 6×6 за 2,5 минуты',d:'Узор 6×6, отличия мельче. Цель — 10 узоров за 2,5 минуты.'}},
 desc:'Внимание к деталям: сравнить два образа клетка за клеткой и найти расхождение.',
 skills:['Внимание к деталям','Зрительное сравнение','Терпение'],
 why:'Найти, что изменилось в версии документа, на фото или в коде — работа для внимательного глаза. Этот навык растёт от тренировки быстрее, чем кажется.',
 labels:['Секунд','Узор','Ошибки'],
 run(done,c){const C=['#E8642C','#3B82F6','#22c55e','#facc15','#8b5cf6'];let r=0,errs=0,t0=performance.now(),cells,diff;
  $('stage').innerHTML=`<div class="gi">Где отличие? Нажимай на правый</div><div class="kdiff"><div id="da"></div><div id="db"></div></div>`;
  const next=()=>{if(r>=c.R){done({time:+((performance.now()-t0)/1000).toFixed(1),errs});return}r++;cnt(null,r);const N=c.n*c.n;cells=[...Array(N)].map(()=>rnd(C.length));diff=rnd(N);let nv;do{nv=rnd(C.length)}while(nv==cells[diff]);
   const html=(alt)=>`<div class="kpat" style="grid-template-columns:repeat(${c.n},1fr)">${cells.map((v,i)=>`<b data-i="${i}" style="background:${C[alt&&i==diff?nv:v]}"></b>`).join('')}</div>`;$('da').innerHTML=html(false);$('db').innerHTML=html(true)};
  $('db').onclick=e=>{const b=e.target.closest('b');if(!b)return;if(+b.dataset.i==diff){SND.ok();b.style.outline='3px solid var(--ok)';later(next,350)}else{errs++;shake(b);fb('✗','var(--err)');cnt(null,null,errs)}};
  every(()=>{const s=(performance.now()-t0)/1000;cnt(Math.floor(s));bar(1-s/c.limit);if(s>=c.limit){stopAll();done({time:+s.toFixed(1),errs,to:true})}},200);cnt(0,1,0);next()},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 10 узоров';return x},
 pv(pv){const C=['#E8642C','#6ea8ff','#4ade80','#facc15'];const f=()=>{const v=[...Array(16)].map(()=>rnd(4)),d=rnd(16);pv.innerHTML=`<span style="display:flex;gap:14px">${[0,1].map(a=>`<span style="display:grid;grid-template-columns:repeat(4,18px);gap:3px">${v.map((x,i)=>`<i style="height:18px;border-radius:3px;background:${C[a&&i==d?(x+1)%4:x]}"></i>`).join('')}</span>`).join('')}</span>`};f();every(f,1600)}}
);o.order=o.day;return o});


/* Упражнение d37-phone. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:37,id:'phone',sk:'mem',title:'Запомни<br>номер',
 task:'Номер телефона показывают 3&nbsp;секунды. Потом <b>выбери его</b> среди похожих.',
 L:{1:{N:10,len:7,show:3000,goal:7,gt:'7 из 10'},2:{N:10,len:10,show:2000,goal:6,gt:'6 из 10',d:'Номера из 10 цифр, показ 2 секунды. Цель — 6 из 10.'}},
 desc:'Кратковременная память на цифры и навык группировки: мозг легче держит «234-56-78», чем семь отдельных цифр.',
 skills:['Память на цифры','Группировка','Внимание'],
 why:'Код, номер, сумма — цифры приходится держать в голове постоянно. Подсказка: разбивай номер на группы по 2–3 цифры, так его объём сокращается втрое.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const fmt=a=>c.len==7?`${a.slice(0,3).join('')}-${a.slice(3,5).join('')}-${a.slice(5).join('')}`:`${a.slice(0,3).join('')} ${a.slice(3,6).join('')}-${a.slice(6,8).join('')}-${a.slice(8).join('')}`;
  KIT.quiz(done,c,{gen(){const a=[...Array(c.len)].map(()=>rnd(10)),opts=[a];while(opts.length<4){const b=[...a],i=1+rnd(c.len-1);if(Math.random()<.5){b[i]=(b[i]+1+rnd(8))%10}else{const j=i-1;[b[i],b[j]]=[b[j],b[i]]}if(!opts.some(o=>o.join('')==b.join('')))opts.push(b)}
   const o=shuffle(opts.map(fmt));return{gi:'Запоминай',s:`<span style="font-size:2.4rem;letter-spacing:.04em">${fmt(a)}</span>`,o,a:o.indexOf(fmt(a)),cols:2,play(cb){later(()=>{$('ks').innerHTML='<span style="font-size:2.4rem;color:var(--muted)">•••-••-••</span>';$('kgi').textContent='Какой был номер?';cb()},c.show)}}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'<span style="font-size:28px">472-15-93</span>',o:['472-15-93','427-15-93','472-51-93'],a:0,cols:1}),2000)}}
);o.order=o.day;return o});


/* Упражнение d39-threerules. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:39,id:'threerules',sk:'flx',title:'Три<br>правила',
 task:'Надпись подсказывает, что сравнить: <b>ЦВЕТ</b>, <b>ФОРМУ</b> или <b>РАЗМЕР</b>. Совпадает ли с образцом?',
 L:{1:{T:90,goal:25,icon:false,gt:'25 верных за 90 секунд'},2:{T:90,goal:22,icon:true,gt:'22 верных за 90 секунд',d:'Правило обозначено только значком: палитра — цвет, квадрат — форма, стрелка ⇕ — размер. Цель — 22.'}},
 desc:'Гибкость мышления по типу Висконсинского теста: держать в голове три правила и переключаться между ними.',
 skills:['Гибкость мышления','Переключение правил','Рабочая память'],
 why:'Один и тот же предмет можно оценивать по-разному: по цене, по качеству, по сроку. Умение быстро менять «линзу» — главный признак гибкого ума.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const C=['#E8642C','#3B82F6','#22c55e'],F=['50%','8px','0'],sh=(o)=>`<i style="display:block;width:${o.s?84:48}px;height:${o.s?84:48}px;background:${C[o.c]};border-radius:${F[o.f]};${o.f==2?'clip-path:polygon(50% 0,100% 100%,0 100%);':''}"></i>`;
  const R=[['ЦВЕТ',window.DEMA_IC('palette'),'c'],['ФОРМА','■','f'],['РАЗМЕР','⇕','s']];
  KIT.quiz(done,c,{gen(){const a={c:rnd(3),f:rnd(3),s:rnd(2)},b={c:rnd(3),f:rnd(3),s:rnd(2)},r=R[rnd(3)];if(Math.random()<.5)b[r[2]]=a[r[2]];const same=a[r[2]]==b[r[2]];
   return{gi:c.icon?`<span style="font-size:1.8rem">${r[1]}</span>`:r[0],s:`<span style="display:flex;gap:30px;align-items:center;height:100px">${sh(a)}<span style="color:var(--muted);font-size:1.4rem">→</span>${sh(b)}</span>`,o:['Совпадает','Нет'],a:same?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const s=Math.random()<.5;return{s:`<span style="font-size:14px;opacity:.7">ЦВЕТ</span><span style="display:flex;gap:16px"><i style="width:40px;height:40px;border-radius:50%;background:#E8642C"></i><i style="width:28px;height:28px;border-radius:5px;background:${s?'#E8642C':'#6ea8ff'}"></i></span>`,o:['Совпадает','Нет'],a:s?0:1,cols:2}},1500)}}
);o.order=o.day;return o});


/* Упражнение d40-orangecircle. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:40,id:'orangecircle',sk:'att',title:'Оранжевый<br>круг',
 task:'Есть ли на экране <b>оранжевый КРУГ</b>? Оранжевые квадраты и&nbsp;синие круги — ловушки.',
 L:{1:{N:30,n:10,goal:24,gt:'24 верных из 30'},2:{N:30,n:20,goal:23,gt:'23 верных из 30',d:'Фигур вдвое больше. Цель — 23 верных из 30.'}},
 desc:'Поиск по сочетанию признаков: мозг не может опереться на один цвет или одну форму, приходится проверять оба.',
 skills:['Зрительный поиск','Внимание к сочетаниям','Скорость решения'],
 why:'Найти нужное письмо, где важен и отправитель, и тема, или нужную вещь на полке по цвету и форме — тот же «сочетанный поиск». Он требует больше внимания и потому хорошо его тренирует.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const yes=Math.random()<.5,it=[];for(let i=0;i<c.n;i++){const t=Math.random()<.5;it.push(t?{col:'#E8642C',sq:1}:{col:'#3B82F6',sq:0})}if(yes)it[rnd(c.n)]={col:'#E8642C',sq:0};
  const pos=[];it.forEach(()=>{let x,y,k=0;do{x=6+rnd(84);y=6+rnd(82);k++}while(k<60&&pos.some(p=>Math.abs(p[0]-x)<11&&Math.abs(p[1]-y)<12));pos.push([x,y])});
  return{s:`<div class="kfield">${it.map((o,i)=>`<i style="left:${pos[i][0]}%;top:${pos[i][1]}%;background:${o.col};border-radius:${o.sq?'4px':'50%'}"></i>`).join('')}</div>`,o:['Есть','Нет'],a:yes?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{pv.innerHTML=`<span style="position:relative;width:160px;height:140px;display:block">${[...Array(10)].map((_,i)=>`<i style="position:absolute;left:${rnd(85)}%;top:${rnd(85)}%;width:18px;height:18px;border-radius:${i%2?'4px':'50%'};background:${i%2?'#E8642C':'#6ea8ff'}"></i>`).join('')}<i style="position:absolute;left:${rnd(85)}%;top:${rnd(85)}%;width:18px;height:18px;border-radius:50%;background:#E8642C;outline:2px solid #fff"></i></span>`};f();every(f,1400)}}
);o.order=o.day;return o});


/* Упражнение d41-changed. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:41,id:'changed',sk:'mem',title:'Что<br>изменилось',
 task:'Запомни фигуры. Через секунду одна поменяется — <b>найди её</b>.',
 L:{1:{N:10,n:6,show:3000,goal:7,gt:'7 из 10'},2:{N:10,n:9,show:3000,goal:7,gt:'7 из 10',d:'9 фигур, и меняется то цвет, то форма. Цель — 7 из 10.'}},
 desc:'Зрительная рабочая память: сохранить картинку и сравнить её с новой после паузы. Это тест на «слепоту к изменениям».',
 skills:['Зрительная память','Внимание к изменениям','Сравнение'],
 why:'Мы замечаем гораздо меньше изменений, чем думаем. Тренировка помогает видеть, что поменялось в обстановке, в настроении собеседника, в цифрах отчёта.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const C=['#E8642C','#3B82F6','#22c55e','#facc15','#8b5cf6','#ec4899'],F=['50%','6px'];let r=0,ok=0,errs=0,it,ch,can=false;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kgr" id="kg" style="max-width:300px"></div>';
  const draw=()=>{$('kg').style.gridTemplateColumns=`repeat(3,1fr)`;$('kg').innerHTML=it.map((o,i)=>`<button data-i="${i}">${o?`<i style="display:block;width:52%;height:52%;background:${C[o.c]};border-radius:${F[o.f]}"></i>`:''}</button>`).join('')};
  const round=()=>{if(r>=c.N){done({ok,errs,N:c.N});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.N);const n=c.n;it=[...Array(9)].map(()=>null);shuffle([...Array(9).keys()]).slice(0,n).forEach(i=>it[i]={c:rnd(6),f:rnd(2)});
   const idx=it.map((o,i)=>o?i:-1).filter(i=>i>=0);ch=idx[rnd(idx.length)];$('kgi').textContent='Запоминай';can=false;draw();
   later(()=>{$('kg').innerHTML=it.map(()=>'<button></button>').join('');later(()=>{const o=it[ch];if(c.n>6&&Math.random()<.5)o.f=1-o.f;else{let nc;do{nc=rnd(6)}while(nc==o.c);o.c=nc}draw();can=true;$('kgi').textContent='Что изменилось?'},1000)},c.show)};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||!can)return;can=false;if(+b.dataset.i==ch){ok++;b.style.outline='3px solid var(--ok)';fb('✓','var(--ok)')}else{errs++;b.style.outline='3px solid var(--err)';$('kg').children[ch].style.outline='3px solid var(--ok)';fb('✗','var(--err)')}cnt(null,ok,errs);later(round,900)};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const C=['#E8642C','#6ea8ff','#4ade80','#facc15','#b794ff','#ec4899'];const v=[0,1,2,3,4,5];let k=0;const f=()=>{if(k%2)v[rnd(6)]=rnd(6);pv.innerHTML=`<span style="display:grid;grid-template-columns:repeat(3,40px);gap:8px">${v.map(x=>`<i style="height:40px;border-radius:50%;background:${C[x]}"></i>`).join('')}</span>`;k++};f();every(f,1000)}}
);o.order=o.day;return o});


/* Упражнение d42-more. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:42,id:'more',sk:'spd',title:'Где<br>больше',
 task:'Точки мелькают на&nbsp;секунду. <b>Где их больше</b> — слева или справа? Не&nbsp;считай, оценивай.',
 L:{1:{N:30,d:.3,goal:22,gt:'22 верных из 30'},2:{N:30,d:.12,goal:21,gt:'21 верный из 30',d:'Разница всего от 10%. Цель — 21 из 30.'}},
 desc:'Чувство количества: врождённая система, которая оценивает «больше–меньше» без счёта. На ней держится интуиция в числах.',
 skills:['Чувство числа','Быстрая оценка','Интуиция'],
 why:'Прикинуть на глаз, где очередь короче, какой вариант выгоднее, сколько людей в зале — это «приблизительное чувство числа». Исследования связывают его с успехами в математике.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const side=n=>{const p=[];while(p.length<n){const x=8+rnd(84),y=8+rnd(84);if(p.every(q=>Math.hypot(q[0]-x,q[1]-y)>11))p.push([x,y])}return `<div style="position:relative;width:46%;aspect-ratio:1;border-radius:5px;background:var(--glass);box-shadow:var(--sh)">${p.map(q=>`<i class="dot" style="position:absolute;left:${q[0]}%;top:${q[1]}%;width:11px;height:11px;margin:-5px;background:var(--black)"></i>`).join('')}</div>`};
  KIT.quiz(done,c,{gen(){const a=10+rnd(12),b=Math.round(a*(1+c.d+Math.random()*.25)),L=Math.random()<.5,l=L?b:a,r=L?a:b;return{s:`<div style="display:flex;gap:4%;width:100%;max-width:340px;justify-content:center">${side(l)}${side(r)}</div>`,hide:1000,mask:'<div style="height:150px"></div>',o:['← Слева','Справа →'],a:L?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{const s=n=>`<span style="position:relative;width:80px;height:80px;display:block;border-radius:5px;background:rgba(255,255,255,.08)">${[...Array(n)].map(()=>`<i style="position:absolute;left:${8+rnd(80)}%;top:${8+rnd(80)}%;width:7px;height:7px;border-radius:50%;background:#fff"></i>`).join('')}</span>`;pv.innerHTML=`<span style="display:flex;gap:16px">${s(8+rnd(6))}${s(8+rnd(6))}</span>`};f();every(f,1200)}}
);o.order=o.day;return o});


/* Упражнение d43-updown. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:43,id:'updown',sk:'flx',title:'Вверх<br>или вниз',
 task:'Слово стоит сверху или снизу. Отвечай, <b>ГДЕ оно стоит</b>, а&nbsp;не что написано.',
 L:{1:{T:60,goal:24,four:false,gt:'24 верных за 60 секунд'},2:{T:60,goal:22,four:true,gt:'22 верных за 60 секунд',d:'Добавляются «влево» и «вправо». Цель — 22 верных.'}},
 desc:'Пространственный Струп: смысл слова спорит с его положением, и мозг учится не слушать первый импульс.',
 skills:['Подавление помех','Пространственное мышление','Контроль'],
 why:'Когда два сигнала противоречат друг другу, мозг тратит силы на конфликт. Тренировка делает этот конфликт дешевле — меньше путаницы, когда информация противоречива.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const D=c.four?['ВВЕРХ','ВНИЗ','ВЛЕВО','ВПРАВО']:['ВВЕРХ','ВНИЗ'],P=[['top:6%;left:50%;transform:translateX(-50%)'],['bottom:6%;left:50%;transform:translateX(-50%)'],['left:2%;top:50%;transform:translateY(-50%)'],['right:2%;top:50%;transform:translateY(-50%)']];
  KIT.quiz(done,c,{gen(){const w=rnd(D.length),p=rnd(D.length);return{s:`<div style="position:relative;width:100%;max-width:330px;height:220px;border-radius:5px;background:var(--glass);box-shadow:var(--sh)"><span style="position:absolute;${P[p]};font-size:1.6rem;font-weight:600">${D[w]}</span></div>`,o:c.four?['↑','↓','←','→']:['↑ Сверху','↓ Снизу'],a:p,cols:c.four?4:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const t=Math.random()<.5;return{s:`<span style="display:block;position:relative;width:150px;height:90px;border-radius:5px;background:rgba(255,255,255,.08)"><span style="position:absolute;left:50%;transform:translateX(-50%);${t?'top:8px':'bottom:8px'};font-size:15px">${t?'ВНИЗ':'ВВЕРХ'}</span></span>`,o:['↑','↓'],a:t?0:1,cols:2}},1400)}}
);o.order=o.day;return o});


/* Упражнение d44-missing. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:44,id:'missing',sk:'att',title:'Пропущенное<br>число',
 task:'В&nbsp;таблице числа от&nbsp;1 до&nbsp;30, <b>одного нет</b>. Найди, какого.',
 L:{1:{N:10,max:30,goal:240,gt:'10 таблиц за 4 минуты'},2:{N:10,max:50,goal:300,gt:'10 таблиц за 5 минут',d:'Числа до 50. Цель — 10 таблиц за 5 минут.'}},
 desc:'Систематический поиск: проверить всё по порядку и найти пробел, не сбиваясь.',
 skills:['Систематичность','Концентрация','Рабочая память'],
 why:'Найти, чего не хватает, труднее, чем найти, что есть: глазу не за что зацепиться. Это навык проверки — списка гостей, комплекта документов, отчёта.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let t0=performance.now();KIT.quiz(r=>done(Object.assign(r,{time:+((performance.now()-t0)/1000).toFixed(0)})),c,{gen(){const m=1+rnd(c.max),v=shuffle([...Array(c.max)].map((_,i)=>i+1).filter(x=>x!=m)),cols=c.max>30?7:6;
   const o=shuffle([m,...shuffle(v).slice(0,3)]);return{s:`<div class="kgr sm" style="grid-template-columns:repeat(${cols},1fr);max-width:330px;pointer-events:none">${v.map(x=>`<button style="aspect-ratio:1.2">${x}</button>`).join('')}</div>`,o,a:o.indexOf(m),cols:4,gi:'Какого числа нет?'}}})},
 result(r,c){const p=r.time<=c.goal&&r.ok>=8;return{pass:p,gap:r.ok<8?`Верно ${r.ok} из 10 — нужно хотя бы 8`:`${r.time} с — цель ${c.goal} с`,num:r.time,unit:'с',lbl:'время на 10 заданий',score:r.time,low:true,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal+'с','Цель уровня']]}},
 pv(pv){const v=shuffle([...Array(16)].map((_,i)=>i+1)).slice(0,15);KIT.pvGrid(pv,[...v,'?'],4,[15])}}
);o.order=o.day;return o});


/* Упражнение d45-dualnback. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:45,id:'dualnback',sk:'mem',title:'Двойной<br>2-back',
 task:'Следи сразу за двумя вещами: <b>где квадрат</b> и&nbsp;<b>какая в&nbsp;нём буква</b>. Жми, если совпало с&nbsp;позапрошлым разом.',
 L:{1:{N:24,n:2,step:3000,goal:65,gt:'точность 65% за 24 шага'},2:{N:30,n:3,step:3000,goal:60,gt:'точность 60% за 30 шагов',d:'Место сравнивай с тем, что было три шага назад (3-back). Цель — точность 60%.'}},
 desc:'Двойной n-back — один из самых известных тренажёров рабочей памяти: два потока информации сразу, и оба нужно держать и обновлять.',
 skills:['Рабочая память','Распределённое внимание','Концентрация'],
 why:'Именно двойной n-back стал знаменит после исследований тренировки рабочей памяти. Он трудный, и это нормально: важна не идеальная точность, а то, что ты держишь два потока одновременно.',
 labels:['Шаг','Верно','Ошибки'],
 run(done,c){const L='КЛМНПРСТ';let k=0,h=[],hit=0,miss=0,fa=0,cr=0,cur=null,pm=false,pl=false;
  $('stage').innerHTML=`<div class="kgr kseq" id="kg" style="grid-template-columns:repeat(3,1fr);max-width:250px">${'<button></button>'.repeat(9)}</div>`;
  $('ctrl').innerHTML='<div class="opts"><button class="opt big" id="bp">Место</button><button class="opt big" id="bl">Буква</button></div>';const B=$('kg').children,n=c.n,nl=2;
  const judge=()=>{if(!cur)return;const mp=h.length>n&&h[h.length-1].p==h[h.length-1-n].p,ml=h.length>nl&&h[h.length-1].l==h[h.length-1-nl].l;
   [[mp,pm],[ml,pl]].forEach(([m,t])=>{if(m&&t)hit++;else if(m&&!t)miss++;else if(!m&&t)fa++;else cr++})};
  const step=()=>{judge();[...B].forEach(b=>{b.className='';b.textContent=''});if(k>=c.N){const tot=hit+miss+fa+cr;done({acc:Math.round(100*(hit+cr)/Math.max(1,tot)),hit,miss,fa,N:c.N});return}k++;cnt(k,hit,miss+fa);bar(1-k/c.N);
   let p=rnd(9),l=L[rnd(L.length)];if(h.length>=n&&Math.random()<.3)p=h[h.length-n].p;if(h.length>=nl&&Math.random()<.3)l=h[h.length-nl].l;h.push({p,l});cur={p,l};pm=pl=false;
   $('bp').className=$('bl').className='opt big';later(()=>{B[p].className='on';B[p].textContent=l;B[p].style.color='#fff';B[p].style.fontSize='1.8rem'},150);later(step,c.step)};
  $('bp').onclick=()=>{if(!cur||pm)return;pm=true;$('bp').classList.add('ok')};$('bl').onclick=()=>{if(!cur||pl)return;pl=true;$('bl').classList.add('ok')};
  cnt(0,0,0);later(step,600)},
 result(r,c){const p=r.acc>=c.goal;return{pass:p,gap:`Точность ${r.acc}% — нужно ${c.goal}%`,num:r.acc,unit:'%',lbl:'точность',score:r.acc,low:false,txt:'',sci:'',stats:[[r.miss+r.fa,'Ошибки'],[c.goal+'%','Цель уровня']]}},
 pv(pv){const f=()=>{const p=rnd(9);KIT.pvGrid(pv,[...Array(9)].map((_,i)=>i==p?'КЛМН'[rnd(4)]:''),3,[p])};f();every(f,1000)}}
);o.order=o.day;return o});


/* Упражнение d46-flashword. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:46,id:'flashword',sk:'spd',title:'Мелькнувшее<br>слово',
 task:'Слово мелькает на&nbsp;долю секунды. <b>Выбери его</b> среди похожих.',
 L:{1:{N:20,ms:400,long:false,goal:14,gt:'14 из 20'},2:{N:20,ms:120,long:true,goal:12,gt:'12 из 20',d:'Показ всего 0,1 секунды, слова длиннее. Цель — 12 из 20.'}},
 desc:'Скорость восприятия: сколько информации мозг успевает «схватить» за мгновение.',
 skills:['Скорость восприятия','Быстрое чтение','Внимание'],
 why:'Время, которое нужно мозгу, чтобы распознать увиденное, — один из главных показателей его скорости. Именно его тренировка связана с тем, как долго мышление остаётся быстрым с возрастом.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const S=[['КОТ','КИТ','КАТ','КОД'],['ДОМ','ДЫМ','ДАМ','ТОМ'],['МОСТ','ПОСТ','ГОСТ','ХОСТ'],['ЛУНА','ЛУПА','ЛУЖА','ЛИНА'],['РОЗА','ПОЗА','КОЗА','РОСА'],['ЛАМПА','ЛАПКА','ЛАВКА','ЛАЙКА'],['ГОРКА','КОРКА','ГОРНО','НОРКА']],Lg=[['ПРОГУЛКА','ПРОКРУТКА','ПЕРЕГРУЗКА','ПРОГУЛЬЩИК'],['КАРТОФЕЛЬ','КАРТОТЕКА','КАРТОЧКА','КАРТИНКА'],['ЗАГАДКА','ЗАКЛАДКА','ЗАПЛАТКА','ЗАРЯДКА'],['ПОСТРОЙКА','ПОСТАНОВКА','ПОДСТАВКА','ПОСТИРУШКА'],['ВЕЛОСИПЕД','ВЕЛОТРЕК','ВЕЛОГОНКА','ВЕЛОРИКША'],['РАЗГОВОР','РАЗБОР','РАЗДОР','РАЗГОН']];
  KIT.quiz(done,c,{gen(){const g=(c.long?Lg:S)[rnd((c.long?Lg:S).length)],o=shuffle([...g]),w=g[0];return{s:`<span class="w" style="font-size:2.6rem">${w}</span>`,hide:c.ms,mask:'<span class="w" style="font-size:2.6rem;color:var(--muted)">#######</span>',o,a:o.indexOf(w),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){let k=0;const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s">${k%2?'#####':'ЛАМПА'}</span><span class="o" style="grid-template-columns:repeat(2,auto)"><span class="${k%2?'ok':''}">ЛАМПА</span><span>ЛАВКА</span></span></span>`;k++};f();every(f,700)}}
);o.order=o.day;return o});


/* Упражнение d47-howmany. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:47,id:'howmany',sk:'flx',title:'Сколько<br>цифр',
 task:'На экране несколько одинаковых цифр. Нажми, <b>СКОЛЬКО их</b>, а&nbsp;не какая это цифра.',
 L:{1:{T:60,max:4,goal:25,size:false,gt:'25 верных за 60 секунд'},2:{T:60,max:6,goal:22,size:true,gt:'22 верных за 60 секунд',d:'Цифры разного размера, до 6 штук. Цель — 22.'}},
 desc:'Числовой Струп: значение цифры спорит с их количеством, и нужно отвечать на правильный вопрос.',
 skills:['Подавление помех','Счёт','Контроль внимания'],
 why:'Когда видишь «333», рука сама тянется к тройке. Эта тренировка учит мозг отвечать на вопрос, который задан, а не на тот, что проще.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const n=1+rnd(c.max);let d;do{d=1+rnd(c.max)}while(d==n&&Math.random()<.85);
  return{s:`<span style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center">${[...Array(n)].map(()=>`<span style="font-size:${c.size?2+rnd(30)/10:3.2}rem">${d}</span>`).join('')}</span>`,o:[...Array(c.max)].map((_,i)=>i+1),a:n-1,cols:c.max>4?3:4}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const n=1+rnd(4),d=1+rnd(4);return{s:String(d).repeat(n).split('').join(' '),o:[1,2,3,4],a:n-1,cols:4}},1300)}}
);o.order=o.day;return o});


/* Упражнение d48-decoy. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:48,id:'decoy',sk:'att',title:'Оранжевый<br>и обманка',
 task:'Следи за <b>оранжевым</b> шаром. Красный — обманка: он бегает рядом и путает. Найди оранжевый.',
 L:{1:{R:10,n:9,t:1,sec:8,sp:1,goal:7,decoy:true,gt:'7 из 10 раундов'},2:{R:10,n:10,t:2,sec:8,sp:1.2,goal:6,decoy:true,gt:'6 из 10 раундов',d:'Два оранжевых и две обманки. Цель — 6 раундов из 10.'}},
 desc:'Слежение с помехой: внимание держит цель, когда рядом есть очень похожий отвлекающий объект.',
 skills:['Слежение','Устойчивость к помехам','Распределённое внимание'],
 why:'Самое трудное для внимания — не много объектов, а похожий объект рядом. Эта тренировка учит не путать главное с похожим.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.track(done,c)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
pv(pv){pv.innerHTML='<span style="position:relative;width:200px;height:150px;display:block" id="pvt"></span>';const P=$('pvt');const b=[...Array(6)].map((_,i)=>({x:20+rnd(160),y:20+rnd(110),a:Math.random()*6.3}));
  P.innerHTML=b.map((o,i)=>`<i style="position:absolute;width:22px;height:22px;margin:-11px;border-radius:50%;background:${i==0?'#E8642C':i==1?'#dc2626':'rgba(255,255,255,.55)'}"></i>`).join('');const E=[...P.children];
  every(()=>b.forEach((o,i)=>{o.x+=Math.cos(o.a)*2;o.y+=Math.sin(o.a)*2;if(o.x<12||o.x>188)o.a=Math.PI-o.a;if(o.y<12||o.y>138)o.a=-o.a;E[i].style.left=o.x+'px';E[i].style.top=o.y+'px'}),40)}}
);o.order=o.day;return o});


/* Упражнение d49-whatcolor. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:49,id:'whatcolor',sk:'mem',title:'Какого<br>цвета',
 task:'Запомни предметы и&nbsp;их цвета. Потом ответь, <b>какого цвета</b> был предмет.',
 L:{1:{n:6,show:12,goal:4,gt:'4 из 6'},2:{n:9,show:16,goal:6,gt:'6 из 9',d:'9 предметов на 16 секунд. Цель — 6 верных.'}},
 desc:'Связывание признаков: память удерживает не просто предмет, а предмет вместе с его свойством.',
 skills:['Память на детали','Связывание признаков','Внимание'],
 why:'Свидетели часто путают, какого цвета была машина или куртка: мозг хранит предмет и цвет отдельно. Тренировка учит связывать их в одно воспоминание.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const I=['ЗОНТ','МАШИНА','ШАРФ','ЧАШКА','КНИГА','ДВЕРЬ','ВЕЛОСИПЕД','ЛАМПА','РЮКЗАК','ДИВАН','ПАЛЬТО','ВАЗА'],C=[['красный','#EF4444'],['синий','#3B82F6'],['зелёный','#22C55E'],['жёлтый','#EAB308'],['фиолетовый','#8B5CF6']];
  const it=shuffle([...I]).slice(0,c.n).map(w=>({w,c:rnd(5)}));let k=0,ok=0,errs=0;const ask=shuffle([...it]);
  $('stage').innerHTML=`<div class="gi">Запоминай</div><div class="kchips">${it.map(o=>`<span style="background:${C[o.c][1]};color:#fff">${o.w}</span>`).join('')}</div>`;cnt(c.show,0,0);
  const next=()=>{if(k>=ask.length){done({ok,errs,N:c.n});return}const o=ask[k++];cnt(`${k}/${c.n}`);$('stage').innerHTML=`<div class="gi">Какого цвета был</div><div class="ks"><span class="w">${o.w}</span></div>`;
   $('ctrl').innerHTML=`<div class="opts" style="grid-template-columns:repeat(5,1fr)">${C.map((x,i)=>`<button class="opt big" data-i="${i}" style="background:${x[1]};min-height:56px" aria-label="${x[0]}"></button>`).join('')}</div>`;
   $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('ctrl').querySelector('.opts').onclick=null;if(+b.dataset.i==o.c){ok++;b.style.outline='3px solid var(--ok)';fb('✓','var(--ok)')}else{errs++;b.style.outline='3px solid var(--black)';fb('✗ был '+C[o.c][0],'var(--err)')}cnt(null,ok,errs);later(next,700)}};
  countdown(c.show,()=>{bar(1);next()})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${c.n} — нужно ${c.goal}`;x.lbl=`из ${c.n}`;return x},
 pv(pv){pv.innerHTML=`<span style="display:flex;flex-wrap:wrap;gap:6px;max-width:220px;justify-content:center">${[['ЗОНТ','#EF4444'],['ШАРФ','#3B82F6'],['ЧАШКА','#22C55E'],['КНИГА','#EAB308'],['ВАЗА','#8B5CF6']].map(([w,c])=>`<span style="padding:7px 9px;border-radius:5px;background:${c};color:#fff;font-size:13px">${w}</span>`).join('')}</span>`}}
);o.order=o.day;return o});


/* Упражнение d50-digitletter. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:50,id:'digitletter',sk:'spd',title:'Цифра<br>или буква',
 task:'Цифра — жми <b>влево</b>, буква — <b>вправо</b>. Как можно быстрее.',
 L:{1:{T:60,goal:35,sim:false,gt:'35 верных за 60 секунд'},2:{T:60,goal:30,sim:true,gt:'30 верных за 60 секунд',d:'Похожие знаки: 0 и О, 3 и З, 6 и б. Цель — 30.'}},
 desc:'Скорость классификации: мгновенно отнести знак к категории и ответить нужной рукой.',
 skills:['Скорость реакции','Классификация','Точность'],
 why:'Быстрые решения «это то или это» мы принимаем сотни раз в день: важно — неважно, мне — не мне. Ускоряя самую простую классификацию, ты освобождаешь ресурс для сложных.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const D='123456789',L='АБВГДЕЖКЛМНПРСТ',SD='0369',SL='ОЗбЧ';KIT.quiz(done,c,{gen(){const dg=Math.random()<.5,ch=c.sim&&Math.random()<.5?(dg?SD:SL)[rnd(4)]:(dg?D:L)[rnd(dg?9:15)];
  return{s:`<span style="font-size:5.5rem">${ch}</span>`,o:['← Цифра','Буква →'],a:dg?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;x.stats=[[r.errs,'Ошибки'],[(r.rt/1000).toFixed(2).replace('.',',')+'с','На ответ']];return x},
 pv(pv){KIT.pv(pv,()=>{const d=Math.random()<.5;return{s:`<span style="font-size:56px">${d?rnd(9)+1:'КМРС'[rnd(4)]}</span>`,o:['Цифра','Буква'],a:d?0:1,cols:2}},1000)}}
);o.order=o.day;return o});


/* Упражнение d51-antonyms. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:51,id:'antonyms',sk:'flx',title:'Антонимы<br>на время',
 task:'Выбери слово <b>с&nbsp;противоположным смыслом</b>.',
 L:{1:{T:60,goal:12,mix:false,gt:'12 верных за 60 секунд'},2:{T:60,goal:11,mix:true,gt:'11 верных за 60 секунд',d:'Антонимы и синонимы вперемешку — смотри на подсказку над словом. Цель — 11.'}},
 desc:'Речевая гибкость: найти слово «наоборот» и не поддаться слову «похоже», которое приходит в голову первым.',
 skills:['Речевая гибкость','Контроль','Словарь'],
 why:'Мозг легко находит похожее и с трудом — противоположное. Тренировка противоположностей развивает умение смотреть на ситуацию с другой стороны.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const D=[['ВЫСОКИЙ','РОСЛЫЙ','НИЗКИЙ'],['ДЕНЬ','СУТКИ','НОЧЬ'],['ТЁПЛЫЙ','ГРЕЮЩИЙ','ХОЛОДНЫЙ'],['ГЛУБОКИЙ','БЕЗДОННЫЙ','МЕЛКИЙ'],['ШИРОКИЙ','ПРОСТОРНЫЙ','УЗКИЙ'],['ВХОД','ПРОХОД','ВЫХОД'],['ПРИХОД','ПРИБЫТИЕ','УХОД'],['ЛЮБОВЬ','ПРИВЯЗАННОСТЬ','НЕНАВИСТЬ'],['ТВЁРДЫЙ','ЖЁСТКИЙ','МЯГКИЙ'],['СВЕТЛЫЙ','ЯРКИЙ','ТЁМНЫЙ'],['ПОЛНЫЙ','НАПОЛНЕННЫЙ','ПУСТОЙ'],['РАННИЙ','ПРЕЖДЕВРЕМЕННЫЙ','ПОЗДНИЙ'],['МОКРЫЙ','ВЛАЖНЫЙ','СУХОЙ'],['ПРЯМОЙ','РОВНЫЙ','КРИВОЙ'],['ВЕРХ','ВЕРШИНА','НИЗ'],['ПОКУПАТЬ','ПРИОБРЕТАТЬ','ПРОДАВАТЬ'],['ОТКРЫТЬ','РАСКРЫТЬ','ЗАКРЫТЬ'],['МИР','ПОКОЙ','ВОЙНА'],['ГОВОРИТЬ','РАССКАЗЫВАТЬ','МОЛЧАТЬ'],['БЛИЗКИЙ','СОСЕДНИЙ','ДАЛЁКИЙ']];
  KIT.quiz(done,c,{gen(){const q=D[rnd(D.length)],syn=c.mix&&Math.random()<.5,oth=shuffle(D.filter(x=>x!==q)).slice(0,2),want=syn?q[1]:q[2],o=shuffle([q[1],q[2],oth[0][2],oth[1][1]]);
   return{gi:c.mix?(syn?'Тот же смысл':'Противоположное'):'',s:`<span class="w">${q[0]}</span>`,o,a:o.indexOf(want),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`слов за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'ВЫСОКИЙ',o:['РОСЛЫЙ','НИЗКИЙ','УЗКИЙ','ДЕНЬ'],a:1,cols:2}),2000)}}
);o.order=o.day;return o});


/* Упражнение d52-doubles. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:52,id:'doubles',sk:'att',title:'Двойные<br>цифры',
 task:'Найди все <b>пары одинаковых цифр</b>, стоящих рядом. Нажимай на&nbsp;них.',
 L:{1:{rows:6,goal:60,limit:150,gt:'все пары за 60 секунд'},2:{rows:10,goal:90,limit:200,gt:'все пары в 10 строках за 90 секунд',d:'10 строк, цифры мельче. Цель — 90 секунд.'}},
 desc:'Сканирование строки: глаз идёт по ряду и ловит повтор, не перескакивая.',
 skills:['Концентрация','Сканирование','Точность'],
 why:'Так проверяют номера, суммы, таблицы: строка за строкой, без пропусков. Этот навык напрямую уменьшает число ошибок в рутинной работе.',
 labels:['Секунд','Найдено','Ошибки'],
 run(done,c){const W=8,cells=[],pairs=[];for(let r=0;r<c.rows;r++){const st=new Set();const np=1+rnd(2);while(st.size<np){const i=rnd(W-1);if(![...st].some(x=>Math.abs(x-i)<2))st.add(i)}
   const row=[];for(let i=0;i<W;i++){if(st.has(i-1))row.push(row[i-1]);else{let d;do{d=rnd(10)}while(i&&d==row[i-1]);row.push(d)}}
   st.forEach(i=>pairs.push(r*W+i));cells.push(...row)}
  const t=pairs.flatMap(p=>[p,p+1]);
  KIT.grid(done,Object.assign({R:1},c),{gen(){return{cols:W,cells,t,gi:n=>`Осталось пар: <b>${Math.ceil((t.length-n)/2)}</b>`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на все пары';return x},
 pv(pv){KIT.pvGrid(pv,['3','7','7','1','4','9','2','2','5','0','8','6'],6,[1,2,6,7])}}
);o.order=o.day;return o});


/* Упражнение d53-route. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:53,id:'route',sk:'mem',title:'Повтори<br>маршрут',
 task:'Точка проходит путь по&nbsp;клеткам. <b>Повтори маршрут</b> нажатиями.',
 L:{1:{R:10,len:4,goal:7,gt:'7 маршрутов из 10'},2:{R:10,len:8,goal:6,gt:'6 маршрутов из 10',d:'Маршрут из 8 шагов. Цель — 6 из 10.'}},
 desc:'Пространственная память на путь: запомнить последовательность соседних шагов, как маршрут по городу.',
 skills:['Память на маршрут','Пространственное мышление','Последовательность'],
 why:'Навигатор сделал нас ленивыми: гиппокамп, отвечающий за ориентирование, тренируется именно запоминанием маршрутов. Здесь он получает свою нагрузку.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.seq(done,Object.assign({show:550},c),{n:16,cols:4,len:()=>c.len})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){let k=0;const p=[0,1,5,6,10,11,15];const f=()=>{KIT.pvGrid(pv,Array(16).fill(''),4,[p[k%7]]);k++};f();every(f,500)}}
);o.order=o.day;return o});


/* Упражнение d54-twoinrow. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:54,id:'twoinrow',sk:'spd',title:'Две<br>подряд',
 task:'Картинки идут потоком. Жми, когда <b>две одинаковые</b> идут подряд.',
 L:{1:{N:50,dur:800,gap:200,maxE:2,sim:false,gt:'все повторы, не больше 2 ошибок'},2:{N:50,dur:600,gap:150,maxE:2,sim:true,gt:'быстрый поток, не больше 2 ошибок',d:'Поток быстрее, и картинки похожие. Не больше 2 ошибок.'}},
 desc:'Обновление рабочей памяти: каждый новый образ сравнивается с предыдущим и тут же заменяет его.',
 skills:['Рабочая память','Скорость сравнения','Бдительность'],
 why:'Это 1-back — простейшая, но постоянная работа памяти: держать «что было только что». На ней строится понимание речи, чтение и любой поток информации.',
 labels:['Картинка','Верно','Ошибки'],
 run(done,c){const A=['apple','car','moon','star','fish','balloon','key','cactus','ball','phones'].map(k=>window.DEMA_IC(k)),S=['◐','◑','◒','◓','◔','◕'];let prev=null;
  KIT.stream(done,c,{gen(){const P=c.sim?S:A;const rep=prev!=null&&Math.random()<.25;let x;if(rep)x=prev;else do{x=P[rnd(P.length)]}while(x==prev);prev=x;return{s:`<span style="font-size:6rem">${x}</span>`,go:rep}},missTxt:'✗ был повтор'})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){const A=['apple','car','moon','star'].map(k=>window.DEMA_IC(k));let p=0;const f=()=>{const x=Math.random()<.3?p:rnd(4);p=x;pv.innerHTML=`<span style="font-size:60px">${A[x]}</span>`};f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d55-shapeword. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:55,id:'shapeword',sk:'flx',title:'Фигура<br>или слово',
 task:'Фигура подписана словом — иногда неверно. <b>Оранжевая</b> рамка — отвечай по&nbsp;фигуре, <b>синяя</b> — по&nbsp;слову.',
 L:{1:{T:90,goal:25,rate:.3,gt:'25 верных за 90 секунд'},2:{T:90,goal:22,rate:.6,gt:'22 верных за 90 секунд',d:'Цвет рамки меняется чаще. Цель — 22.'}},
 desc:'Переключение между двумя источниками информации, которые противоречат друг другу.',
 skills:['Переключение','Контроль внимания','Гибкость'],
 why:'Подпись говорит одно, картинка — другое: так выглядят манипулятивные заголовки и рекламные обещания. Мозг учится выбирать, чему верить, по правилу, а не по первому впечатлению.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const F=[['КРУГ','50%',''],['КВАДРАТ','8px',''],['ТРЕУГОЛЬНИК','0','clip-path:polygon(50% 0,100% 100%,0 100%);']];let rule=0;
  KIT.quiz(done,c,{gen(){if(Math.random()<c.rate)rule=1-rule;const f=rnd(3),w=Math.random()<.5?f:rnd(3);
   return{s:`<div style="padding:18px 26px;border:4px solid ${rule?'#3B82F6':'#E8642C'};border-radius:8px;display:flex;flex-direction:column;align-items:center;gap:12px"><i style="display:block;width:80px;height:80px;background:var(--black);border-radius:${F[f][1]};${F[f][2]}"></i><span style="font-size:1.3rem;font-weight:600">${F[w][0]}</span></div>`,o:['Круг','Квадрат','Треугольник'],a:rule?w:f,cols:3}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const b=Math.random()<.5;return{s:`<span style="padding:10px 16px;border:3px solid ${b?'#6ea8ff':'#E8642C'};border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:6px"><i style="width:40px;height:40px;border-radius:50%;background:#fff"></i><span style="font-size:13px">КВАДРАТ</span></span>`,o:['Круг','Квадрат'],a:b?1:0,cols:2}},1500)}}
);o.order=o.day;return o});


/* Упражнение d56-digitstream. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:56,id:'digitstream',sk:'att',title:'Цифра<br>в потоке',
 task:'Буквы мелькают быстро. Среди них <b>одна цифра</b>. Какая?',
 L:{1:{N:10,rate:250,two:false,goal:7,gt:'7 из 10'},2:{N:10,rate:110,two:true,goal:6,gt:'6 из 10',d:'10 знаков в секунду и две цифры — назови обе. Цель — 6 из 10.'}},
 desc:'Быстрая последовательная подача (RSVP): внимание вылавливает цель из потока, где всё сменяется за доли секунды.',
 skills:['Скорость внимания','Бдительность','Восприятие'],
 why:'После того как мозг заметил одно, он на полсекунды «слепнет» — это называют морганием внимания. Тренировка сокращает это окно, и ты меньше пропускаешь в быстром потоке.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const L='БВГДЖЗКЛМНПРСТФХ';KIT.quiz(done,c,{gen(){const n=14+rnd(6),p1=4+rnd(n-8),p2=c.two?p1+2+rnd(4):-1,d1=1+rnd(9);let d2;do{d2=1+rnd(9)}while(d2==d1);
   let o;let ans;if(c.two){const pr=[[d1,d2],[d2,d1],[d1,(d2%9)+1],[(d1%9)+1,d2]].map(x=>x.join(' и '));o=shuffle([...new Set(pr)]);ans=o.indexOf(d1+' и '+d2)}else{o=shuffle([d1,(d1%9)+1,((d1+3)%9)+1,((d1+5)%9)+1]);ans=o.indexOf(d1)}
   return{gi:c.two?'Какие две цифры?':'Какая цифра?',s:'<span class="w" id="kr" style="font-size:5rem;min-width:1em"></span>',o,a:ans,cols:2,
    play(cb){for(let i=0;i<n;i++)later(()=>{const e=$('kr');if(e)e.textContent=i==p1?d1:i==p2?d2:L[rnd(L.length)]},300+i*c.rate);later(()=>{const e=$('kr');if(e)e.textContent='?';cb()},300+n*c.rate)}}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const L='БВГДКЛМНПРСТ';const f=()=>{const d=Math.random()<.12;pv.innerHTML=`<span style="font-size:64px;color:${d?'#E8642C':'#fff'}">${d?1+rnd(9):L[rnd(12)]}</span>`};f();every(f,250)}}
);o.order=o.day;return o});


/* Упражнение d57-lastthree. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:57,id:'lastthree',sk:'mem',title:'Последние<br>три',
 task:'Слова идут потоком, длину не знаешь. Когда остановится — <b>вспомни три последних</b> по&nbsp;порядку.',
 L:{1:{N:10,k:3,goal:6,gt:'6 потоков из 10'},2:{N:10,k:4,goal:5,gt:'5 потоков из 10',d:'Вспоминай последние четыре слова. Цель — 5 из 10.'}},
 desc:'Обновление рабочей памяти: каждое новое слово вытесняет самое старое, и «окно» всё время сдвигается.',
 skills:['Обновление памяти','Рабочая память','Концентрация'],
 why:'Так мы следим за разговором: держим последние фразы, а старое отпускаем. Тренировка «бегущего окна» помогает не терять нить в длинных обсуждениях.',
 labels:['Поток','Верно','Ошибки'],
 run(done,c){const W=['КОТ','ДОМ','ЛЕС','МЯЧ','СОК','ЧАЙ','ЗОНТ','МОСТ','ЛУНА','РЕКА','НОТА','ПИРОГ','ВАЗА','РОЗА','ЛИСА','ГОРА','ШАРФ','ПЕРО','КЛЮЧ','ЛАМПА'];let r=0,ok=0,errs=0,seq=[],pos=0,on=false;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kst" id="ks" style="min-height:110px;font-size:2.8rem;font-weight:600"></div><div class="kin" id="kin" style="font-size:1.1rem;letter-spacing:0"></div>';$('ctrl').innerHTML='<div class="opts" id="ko" style="grid-template-columns:repeat(3,1fr)"></div>';
  const round=()=>{if(r>=c.N){done({ok,errs,N:c.N});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.N);const n=c.k+2+rnd(5);seq=shuffle([...W]).slice(0,n);pos=0;on=false;$('ko').innerHTML='';$('kin').textContent='';$('kgi').textContent='Слушай поток';
   seq.forEach((w,i)=>{later(()=>{$('ks').textContent=w;pop($('ks'))},300+i*900);later(()=>$('ks').textContent='',300+i*900+700)});
   later(()=>{on=true;$('ks').textContent='Стоп';$('kgi').textContent=`Последние ${c.k} по порядку`;const tail=seq.slice(-c.k);$('ko').innerHTML=shuffle([...seq.slice(-c.k-2)]).map(w=>`<button class="opt big">${w}</button>`).join('')},300+n*900)};
  $('ko').onclick=e=>{const b=e.target.closest('button');if(!b||!on||b.disabled)return;const tail=seq.slice(-c.k);if(b.textContent==tail[pos]){pos++;b.disabled=true;b.classList.add('ok');$('kin').textContent=tail.slice(0,pos).join(' · ');if(pos==c.k){on=false;ok++;fb('✓','var(--ok)');cnt(null,ok);later(round,800)}}
   else{on=false;errs++;b.classList.add('err');fb('✗ было: '+tail.join(' · '),'var(--err)');cnt(null,null,errs);later(round,1500)}};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){const W=['КОТ','ДОМ','ЛЕС','МЯЧ','СОК','ЧАЙ'];let k=0;const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s">${W[k%6]}</span></span>`;k++};f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d58-star. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:58,id:'star',sk:'spd',title:'Есть<br>звезда?',
 task:'Строка мелькает на&nbsp;секунду. <b>Есть ли в&nbsp;ней звезда</b>?',
 L:{1:{N:40,len:7,ms:1500,sim:false,goal:32,gt:'32 верных из 40'},2:{N:40,len:11,ms:1200,sim:true,goal:30,gt:'30 верных из 40',d:'Строки длиннее, значки похожи на звезду. Цель — 30.'}},
 desc:'Скорость зрительного поиска: просканировать строку за ограниченное время и уверенно ответить «да» или «нет».',
 skills:['Скорость поиска','Уверенность решения','Внимание'],
 why:'Ответ «нет» требует проверить всё, а «да» — только найти. Тренировка учит мозг быстро и честно проверять, не бросая поиск на полпути.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const A=['●','■','▲','◆','♥','♣','✚','☾'],S=['✦','✧','✶','✷','✸','❋','✱','☆'];KIT.quiz(done,c,{gen(){const P=c.sim?S:A,yes=Math.random()<.5,row=[...Array(c.len)].map(()=>P[rnd(P.length)]);if(yes)row[rnd(c.len)]='★';
  return{s:`<span style="font-size:${c.len>8?1.7:2.2}rem;letter-spacing:.12em">${row.join('')}</span>`,hide:c.ms,mask:'',o:['Есть ★','Нет'],a:yes?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){KIT.pv(pv,()=>{const y=Math.random()<.5,r=[...Array(7)].map(()=>'●■▲◆♥'[rnd(5)]);if(y)r[rnd(7)]='★';return{s:`<span style="font-size:24px;letter-spacing:.1em">${r.join('')}</span>`,o:['Есть','Нет'],a:y?0:1,cols:2}},1400)}}
);o.order=o.day;return o});


/* Упражнение d59-alternate. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:59,id:'alternate',sk:'flx',title:'Чередуй<br>цвета',
 task:'Нажимай числа по&nbsp;порядку, чередуя цвета: <b>1 оранжевая, 2 синяя, 3 оранжевая…</b> На каждое число есть ловушка другого цвета.',
 L:{1:{max:12,goal:60,limit:180,gt:'числа до 12 за 60 секунд'},2:{max:20,goal:100,limit:240,gt:'числа до 20 за 100 секунд',d:'Числа до 20. Цель — 100 секунд.'}},
 desc:'Тест прокладывания пути (Trail Making): держать порядок и одновременно правило чередования.',
 skills:['Переключение','Рабочая память','Зрительный поиск'],
 why:'Этот тест врачи используют, чтобы оценить гибкость мышления. Он моделирует ситуацию, когда нужно идти по плану и всё время помнить о дополнительном условии.',
 labels:['Секунд','Шаг','Ошибки'],
 run(done,c){const O='#E8642C',B='#2563eb',items=[];for(let i=1;i<=c.max;i++){items.push({v:i,c:i%2?O:B,t:1});items.push({v:i,c:i%2?B:O,t:0})}const g=shuffle(items),cols=c.max>12?6:6;
  const t=[...Array(c.max)].map((_,i)=>g.findIndex(x=>x.v==i+1&&x.t));
  KIT.grid(done,Object.assign({R:1},c),{gen(){return{cols,cells:g.map(x=>x.v),st:g.map(x=>`background:${x.c};color:#fff`),t,ordered:true,gi:k=>k>=c.max?'':`Нажми <b style="color:${(k+1)%2?O:B}">${k+1}</b>`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на все числа';return x},
 pv(pv){const v=shuffle([...Array(12)].map((_,i)=>i));KIT.pvGrid(pv,v.map(i=>`<span style="display:grid;place-items:center;width:100%;height:100%;border-radius:4px;background:${i%2?'#6ea8ff':'#E8642C'}">${(i>>1)+1}</span>`),4,[])}}
);o.order=o.day;return o});


/* Упражнение d60-control. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:60,id:'control60',sk:'att',one:true,title:'Контрольный<br>тест 2',
 task:'Два месяца позади. 4 мини-упражнения по&nbsp;30 секунд — <b>сравни себя с&nbsp;днём 30</b>.',
 L:{1:{gt:'пройти 4 части теста'},2:{gt:'пройти 4 части теста'}},
 desc:'Контрольный замер четырёх направлений: внимание, гибкость, память и скорость. Те же задания, что и в прошлый раз, — поэтому рост видно честно.',
 skills:['Внимание','Гибкость','Память','Скорость'],
 why:'Тренировка работает, когда видно результат. Контрольный тест сравнивает тебя с тобой: никаких средних по больнице, только твой собственный путь.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.control(done,c,60)},
 result(r,c){return{pass:true,gap:'',num:'4',unit:'/4',lbl:'части пройдены',score:4,low:false,txt:'',sci:'',stats:[['4','Части'],['30с','Каждая']]}},
 pv(pv){KIT.pvGrid(pv,['1','С','2',window.DEMA_IC('bolt')],2,[0,3])}}
);o.order=o.day;return o});


/* Упражнение d61-swapbtn. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:61,id:'swapbtn',sk:'flx',title:'Перевёрнутые<br>кнопки',
 task:'Это круг? Отвечай <b>ДА</b> или <b>НЕТ</b>. Но кнопки иногда меняются местами.',
 L:{1:{N:40,T:90,goal:32,rate:.3,gt:'32 верных из 40 за 90 секунд'},2:{N:40,T:90,goal:30,rate:1,gt:'30 верных из 40',d:'Кнопки меняются после каждого ответа. Цель — 30 верных.'}},
 desc:'Гибкость моторных привычек: рука запоминает, где «да», и мозгу приходится каждый раз её перепроверять.',
 skills:['Гибкость','Контроль привычки','Внимание'],
 why:'Привычка жать в одно и то же место экономит силы, но подводит, когда интерфейс меняется. Тренировка учит смотреть, а не жать по памяти.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let sw=false;const t0=performance.now();KIT.quiz(r=>done(r),{N:c.N},{gen(){if(Math.random()<c.rate)sw=!sw;const circ=Math.random()<.5,o=sw?['НЕТ','ДА']:['ДА','НЕТ'];
  return{s:`<i style="display:block;width:110px;height:110px;background:var(--black);border-radius:${circ?'50%':['8px','0'][rnd(2)]};${!circ&&Math.random()<.5?'clip-path:polygon(50% 0,100% 100%,0 100%);':''}"></i>`,gi:'Это круг?',o,a:o.indexOf(circ?'ДА':'НЕТ'),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){KIT.pv(pv,()=>{const c=Math.random()<.5,s=Math.random()<.5,o=s?['НЕТ','ДА']:['ДА','НЕТ'];return{s:`<i style="display:block;width:56px;height:56px;background:#fff;border-radius:${c?'50%':'6px'}"></i>`,o,a:o.indexOf(c?'ДА':'НЕТ'),cols:2}},1300)}}
);o.order=o.day;return o});


/* Упражнение d62-letters. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:62,id:'letters',sk:'att',title:'Таблица<br>букв',
 task:'Нажимай буквы <b>по алфавиту</b>: А, Б, В…',
 L:{1:{goal:120,limit:300,mix:false,gt:'таблица 5×5 за 2 минуты'},2:{goal:150,limit:360,mix:true,gt:'буквы и цифры за 2,5 минуты',d:'Буквы и цифры вперемешку: А, 1, Б, 2… Цель — 2,5 минуты.'}},
 desc:'Буквенная таблица Шульте: поиск по алфавиту задействует не только зрение, но и речевую память.',
 skills:['Зрительный поиск','Концентрация','Переключение'],
 why:'Алфавит мы знаем наизусть, но искать по нему в беспорядке непросто. Смешанная версия — ещё и переключение между двумя рядами, как в работе с документами и цифрами.',
 labels:['Секунд','Шаг','Ошибки'],
 run(done,c){const A='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭ'.split('');let seq=c.mix?[...Array(12)].flatMap((_,i)=>[A[i],String(i+1)]).concat([A[12]]):A;const g=shuffle([...seq]);
  KIT.grid(done,Object.assign({R:1},c),{gen(){return{cols:5,cells:g,t:seq.map(x=>g.indexOf(x)),ordered:true,gi:k=>k>=seq.length?'':`Нажми <b>${seq[k]}</b>`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на всю таблицу';return x},
 pv(pv){KIT.pvGrid(pv,shuffle('АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭ'.split('')),5,[])}}
);o.order=o.day;return o});


/* Упражнение d63-signname. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:63,id:'signname',sk:'mem',title:'Знак<br>и имя',
 task:'Каждому значку дали имя. Запомни пары, потом <b>выбери имя</b> для значка.',
 L:{1:{n:5,show:30,goal:4,gt:'4 из 5'},2:{n:8,show:40,goal:6,gt:'6 из 8',d:'8 пар на 40 секунд. Цель — 6 верных.'}},
 desc:'Ассоциативная память на абстрактное: связать бессмысленный значок с именем.',
 skills:['Ассоциативная память','Запоминание имён','Воображение'],
 why:'Это модель запоминания имён: лицо — тоже «значок», к которому надо привязать слово. Придумай, на что похож значок, и свяжи образ с именем.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const S=['⌘','⌬','⏣','⎔','⍟','⌖','⏚','⎈','⍾','⌇'],N=['ЛИРА','ТОМ','ВЕГА','РОН','ИДА','МАРК','ЗОЯ','ЛЕВ','НИКА','ГЛЕБ'];const s=shuffle([...S]).slice(0,c.n),n=shuffle([...N]).slice(0,c.n),P=s.map((x,i)=>[x,n[i]]);let k=0,ok=0,errs=0;
  $('stage').innerHTML=`<div class="gi">Запоминай</div><div class="kpairs">${P.map(p=>`<div><span style="font-size:1.8rem">${p[0]}</span>—<span>${p[1]}</span></div>`).join('')}</div>`;cnt(c.show,0,0);const ask=shuffle([...P]);
  const next=()=>{if(k>=ask.length){done({ok,errs,N:c.n});return}const p=ask[k++];const o=shuffle([p[1],...shuffle(P.filter(x=>x!==p)).slice(0,3).map(x=>x[1])]);cnt(`${k}/${c.n}`);
   $('stage').innerHTML=`<div class="gi">Как зовут значок?</div><div class="ks"><span style="font-size:5rem">${p[0]}</span></div>`;$('ctrl').innerHTML=`<div class="opts">${o.map(x=>`<button class="opt big">${x}</button>`).join('')}</div>`;
   $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('ctrl').querySelector('.opts').onclick=null;if(b.textContent==p[1]){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');fb('✗ это '+p[1],'var(--err)')}cnt(null,ok,errs);later(next,700)}};
  countdown(c.show,()=>{bar(1);next()})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${c.n} — нужно ${c.goal}`;x.lbl=`из ${c.n}`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'<span style="font-size:44px">⌬</span>',o:['ВЕГА','ТОМ','ИДА'],a:0,cols:3}),2000)}}
);o.order=o.day;return o});


/* Упражнение d64-drum. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:64,id:'drum',sk:'spd',title:'Барабан',
 task:'Жми по&nbsp;двум кнопкам <b>по&nbsp;очереди</b> — как можно быстрее.',
 L:{1:{R:3,sec:10,k:2,goal:50,gt:'50 нажатий за 10 секунд'},2:{R:3,sec:10,k:3,goal:45,gt:'45 нажатий за 10 секунд',d:'Три кнопки по порядку: 1-2-3-1-2-3. Цель — 45 правильных нажатий.'}},
 desc:'Моторная скорость и ритм: мозг управляет быстрыми чередующимися движениями пальцев.',
 skills:['Моторная скорость','Координация','Ритм'],
 why:'Скорость простых движений — хороший показатель того, как быстро мозг отдаёт команды телу. Это ещё и отличная разминка перед сложной работой.',
 labels:['Секунд','Нажатий','Попытка'],
 run(done,c){let r=0,best=0,n=0,nx=0,on=false;$('stage').innerHTML='<div class="gi" id="kgi"></div><div class="donemsg" id="kn" style="font-size:5rem">0</div>';
  $('ctrl').innerHTML=`<div class="opts" id="ko" style="grid-template-columns:repeat(${c.k},1fr)">${[...Array(c.k)].map((_,i)=>`<button class="opt big" style="min-height:120px;font-size:1.6rem">${i+1}</button>`).join('')}</div>`;const B=$('ko').children;
  const mark=()=>[...B].forEach((b,i)=>b.style.outline=i==nx?'3px solid var(--orange)':'');
  const round=()=>{if(r>=c.R){done({best});return}r++;n=0;nx=0;$('kn').textContent='0';cnt(c.sec,0,r);$('kgi').textContent='Готовься…';mark();
   later(()=>{on=true;$('kgi').textContent='Жми!';SND.start();const t0=performance.now();const iv=every(()=>{const left=c.sec-(performance.now()-t0)/1000;cnt(Math.max(0,Math.ceil(left)));bar(left/c.sec);if(left<=0){clearInterval(iv);on=false;best=Math.max(best,n);$('kgi').textContent=`Попытка ${r}: ${n}`;later(round,1500)}},100)},1200)};
  $('ko').onclick=e=>{const b=e.target.closest('button');if(!b||!on)return;const i=[...B].indexOf(b);if(i==nx){n++;nx=(nx+1)%c.k;$('kn').textContent=n;cnt(null,n);mark()}else shake(b)};
  later(round,300)},
 result(r,c){return{pass:r.best>=c.goal,gap:`Лучшая попытка — ${r.best}, нужно ${c.goal}`,num:r.best,unit:'',lbl:'нажатий за 10 секунд',score:r.best,low:false,txt:'',sci:'',stats:[[c.R,'Попытки'],[c.goal,'Цель уровня']]}},
 pv(pv){let k=0;const f=()=>{pv.innerHTML=`<span style="display:flex;gap:10px">${[0,1].map(i=>`<span style="width:70px;height:70px;border-radius:6px;background:${k%2==i?'#E8642C':'rgba(255,255,255,.12)'};display:grid;place-items:center;color:#fff">${i+1}</span>`).join('')}</span>`;k++};f();every(f,250)}}
);o.order=o.day;return o});


/* Упражнение d65-navon. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:65,id:'navon',sk:'flx',title:'Большая<br>буква',
 task:'Большая буква сложена из маленьких. Нажми <b>БОЛЬШУЮ</b> букву.',
 L:{1:{N:40,T:90,goal:32,mix:false,gt:'32 верных из 40'},2:{N:40,T:90,goal:30,mix:true,gt:'30 верных из 40',d:'Правило меняется: надпись сверху подсказывает, какую букву называть — большую или маленькую. Цель — 30.'}},
 desc:'Глобальное и локальное восприятие (тест Навона): видеть и лес, и деревья — и переключаться между ними.',
 skills:['Переключение масштаба','Гибкость восприятия','Внимание'],
 why:'Одни люди сразу видят общую картину, другие — детали. Сильное мышление умеет и то и другое. Здесь тренируется именно это переключение.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const M={Н:['10001','10001','11111','10001','10001'],Т:['11111','00100','00100','00100','00100'],Л:['00111','01001','01001','01001','11001'],П:['11111','10001','10001','10001','10001'],Г:['11111','10000','10000','10000','10000'],Х:['10001','01010','00100','01010','10001']},K=Object.keys(M);
  KIT.quiz(done,{N:c.N},{gen(){const big=K[rnd(K.length)];let sm;do{sm=K[rnd(K.length)]}while(sm==big);const loc=c.mix&&Math.random()<.5,want=loc?sm:big;const o=shuffle([big,sm,...shuffle(K.filter(x=>x!=big&&x!=sm)).slice(0,2)]);
   return{gi:c.mix?(loc?'маленькая':'БОЛЬШАЯ'):'',s:`<span style="display:grid;grid-template-columns:repeat(5,22px);gap:2px;font-size:20px;line-height:22px;font-weight:600">${M[big].join('').split('').map(x=>`<span>${x=='1'?sm:''}</span>`).join('')}</span>`,o,a:o.indexOf(want),cols:4}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const P=['10001','10001','11111','10001','10001'];pv.innerHTML=`<span style="display:grid;grid-template-columns:repeat(5,16px);gap:2px;font-size:14px;line-height:16px;color:#fff">${P.join('').split('').map(x=>`<span>${x=='1'?'Т':''}</span>`).join('')}</span>`}}
);o.order=o.day;return o});


/* Упражнение d66-hidden. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:66,id:'hidden',sk:'att',title:'Спрятанные<br>слова',
 task:'В&nbsp;сетке букв спрятаны 4 слова. <b>Найди их</b> и&nbsp;отметь.',
 L:{1:{n:6,vert:false,goal:180,limit:360,gt:'4 слова в сетке 6×6 за 3 минуты'},2:{n:8,vert:true,goal:240,limit:420,gt:'4 слова в сетке 8×8 за 4 минуты',d:'Сетка 8×8, слова и по горизонтали, и по вертикали. Цель — 4 минуты.'}},
 desc:'Поиск знакомых образов в хаосе: внимание и словарь работают вместе.',
 skills:['Зрительный поиск','Распознавание слов','Терпение'],
 why:'Мозг ищет смысл повсюду, и эта игра использует его силу: заметить слово среди случайных букв — то же, что увидеть важное в потоке данных.',
 labels:['Секунд','Найдено','Ошибки'],
 run(done,c){const W=['КОТ','ЛЕС','ДОМ','СОК','МИР','ЛУНА','РЕКА','НОТА','ЗИМА','СОВА','ГОРА','ПАРК','ЛЕТО','ЧАЙ','МЕД','СЫР'].filter(w=>w.length<=c.n-2);const N=c.n,g=Array(N*N).fill(null),words=[],cells=[];let tries=0;
  while(words.length<4&&tries++<500){const w=W[rnd(W.length)];if(words.includes(w))continue;const v=c.vert&&Math.random()<.5,r=rnd(v?N-w.length+1:N),cc=rnd(v?N:N-w.length+1),idx=[...w].map((_,i)=>v?(r+i)*N+cc:r*N+cc+i);
   if(idx.every((p,i)=>g[p]==null)){idx.forEach((p,i)=>g[p]=w[i]);words.push(w);cells.push(idx)}}
  const L='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЯ';for(let i=0;i<g.length;i++)if(g[i]==null)g[i]=L[rnd(L.length)];
  const t=cells.flat();KIT.grid(done,Object.assign({R:1},c),{gen(){return{cols:N,cells:g,t,gi:k=>`Слова: ${words.map(w=>`<span style="opacity:${cells[words.indexOf(w)].every(p=>$('kg')?.children[p]?.classList.contains('dn'))?.35:1}">${w.replace(/./g,'•')}</span>`).join(' ')}`}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 4 слова';return x},
 pv(pv){KIT.pvGrid(pv,'ЛКОТРЛЕСУМПДОМЖА'.split(''),4,[1,2,3])}}
);o.order=o.day;return o});


/* Упражнение d67-pattern. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:67,id:'pattern',sk:'mem',title:'Запомни<br>узор',
 task:'Клетки загораются на&nbsp;2 секунды. Потом <b>нажми те же</b> клетки.',
 L:{1:{R:10,k:5,hold:2000,goal:7,gt:'7 узоров из 10'},2:{R:10,k:7,hold:1500,goal:6,gt:'6 узоров из 10',d:'7 клеток, показ 1,5 секунды. Цель — 6 из 10.'}},
 desc:'Зрительная память на образ: запомнить расположение целиком, «фотографией».',
 skills:['Зрительная память','Пространственное мышление','Концентрация'],
 why:'Запомнить схему, план комнаты, расположение на слайде с одного взгляда — это зрительная рабочая память. Она тренируется именно такими узорами.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.seq(done,c,{n:16,cols:4,together:true,len:()=>c.k})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){const f=()=>KIT.pvGrid(pv,Array(16).fill(''),4,shuffle([...Array(16).keys()]).slice(0,5));f();every(f,1500)}}
);o.order=o.day;return o});


/* Упражнение d69-dotopp. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:69,id:'dotopp',sk:'flx',title:'Точка<br>наоборот',
 task:'Точка появилась с&nbsp;одной стороны — <b>жми кнопку с&nbsp;другой</b>.',
 L:{1:{N:40,goal:34,mix:false,gt:'34 верных из 40'},2:{N:40,goal:32,mix:true,gt:'32 верных из 40',d:'Оранжевая точка — жми с той же стороны, синяя — с другой. Цель — 32.'}},
 desc:'Тест Саймона наоборот: рука хочет нажать туда, где сигнал, и мозг должен её остановить.',
 skills:['Контроль импульса','Пространственная гибкость','Скорость'],
 why:'Тянуться к тому, что ближе, — врождённая реакция. Умение действовать против неё — основа самоконтроля в мелочах: не хвататься за первое попавшееся.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){KIT.quiz(done,c,{gen(){const L=Math.random()<.5,same=c.mix&&Math.random()<.5;return{s:`<div style="width:100%;max-width:330px;height:150px;position:relative"><i class="dot" style="position:absolute;top:45px;${L?'left':'right'}:10px;width:60px;height:60px;background:${same?'#E8642C':'#3B82F6'}"></i></div>`,o:['←','→'].map(x=>`<span style="font-size:2.2rem">${x}</span>`),a:same?(L?0:1):(L?1:0),cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){KIT.pv(pv,()=>{const L=Math.random()<.5;return{s:`<span style="display:flex;width:170px;justify-content:${L?'flex-start':'flex-end'}"><i style="width:36px;height:36px;border-radius:50%;background:#6ea8ff"></i></span>`,o:['←','→'],a:L?1:0,cols:2}},1100)}}
);o.order=o.day;return o});


/* Упражнение d71-story. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:71,id:'story',sk:'mem',title:'Короткий<br>рассказ',
 task:'Прочитай рассказ из трёх предложений. Потом <b>ответь на&nbsp;вопросы</b> о&nbsp;деталях.',
 L:{1:{R:5,read:15,delay:0,goal:12,gt:'12 верных из 15'},2:{R:5,read:15,delay:20,goal:11,gt:'11 верных из 15',d:'Вопросы появляются через 20 секунд паузы. Цель — 11 из 15.'}},
 desc:'Память на смысл и детали: удержать прочитанное, чтобы точно его пересказать.',
 skills:['Смысловая память','Внимательное чтение','Детали'],
 why:'Мы много читаем и мало помним. Здесь мозг учится читать так, чтобы детали оставались: кто, где, сколько, какого цвета.',
 labels:['Рассказ','Верно','Ошибки'],
 run(done,c){const S=[{t:'Анна купила три жёлтых тюльпана на рынке у вокзала. Она заплатила 12 евро и отдала цветы соседке Марте. Марта поставила их в синюю вазу.',q:[['Сколько тюльпанов?',['три','пять','два'],0],['Какого цвета ваза?',['синяя','белая','жёлтая'],0],['Как зовут соседку?',['Марта','Мария','Майя'],0]]},
 {t:'В среду в 7 утра Игорь вышел на пробежку с собакой Бимом. Они пробежали 5 километров вдоль реки. Дома Игорь выпил стакан апельсинового сока.',q:[['В какой день?',['в среду','в пятницу','в понедельник'],0],['Сколько километров?',['5','3','7'],0],['Какой сок?',['апельсиновый','яблочный','томатный'],0]]},
 {t:'Поезд из Кишинёва опоздал на 40 минут. В третьем вагоне ехала учительница с красным чемоданом. Она читала книгу о пчёлах.',q:[['На сколько опоздал поезд?',['на 40 минут','на 20 минут','на час'],0],['Какой вагон?',['третий','пятый','второй'],0],['О чём книга?',['о пчёлах','о птицах','о море'],0]]},
 {t:'Олег испёк пирог с вишней для дня рождения дочери. Дочери исполнилось 9 лет. Гостей было шестеро, и все попросили добавки.',q:[['С чем пирог?',['с вишней','с яблоками','с капустой'],0],['Сколько лет дочери?',['9','7','10'],0],['Сколько гостей?',['шесть','восемь','четыре'],0]]},
 {t:'В музее открыли выставку старинных часов. Самым старым часам 300 лет, их привезли из Праги. На открытие пришло 120 человек.',q:[['Сколько лет самым старым часам?',['300','200','500'],0],['Откуда их привезли?',['из Праги','из Вены','из Рима'],0],['Сколько пришло людей?',['120','200','80'],0]]},
 {t:'Лиза взяла в библиотеке две книги и зелёный зонт забыла на скамейке. Вернувшись через час, она нашла зонт у охранника. Охранника звали Пётр.',q:[['Сколько книг?',['две','три','одну'],0],['Какого цвета зонт?',['зелёный','чёрный','красный'],0],['Как звали охранника?',['Пётр','Павел','Иван'],0]]}];
  let r=0,ok=0,errs=0;const st=shuffle([...S]).slice(0,c.R);
  const story=()=>{if(r>=c.R){done({ok,errs,N:c.R*3});return}const s=st[r++];cnt(r,ok,errs);bar(1-(r-1)/c.R);$('ctrl').innerHTML=`<button class="opt big wide" id="kr">Прочитал</button>`;
   $('stage').innerHTML=`<div class="gi">Читай внимательно</div><div style="font-size:1.15rem;line-height:1.5;max-width:340px;text-align:left">${s.t}</div>`;let qi=0,go=false;
   const ask=()=>{if(qi>=3){later(story,300);return}const [q,o0,a]=s.q[qi++],o=shuffle([...o0]);$('stage').innerHTML=`<div class="gi">${q}</div>`;$('ctrl').innerHTML=`<div class="opts" style="grid-template-columns:1fr">${o.map(x=>`<button class="opt big">${x}</button>`).join('')}</div>`;
    $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('ctrl').querySelector('.opts').onclick=null;if(b.textContent==o0[a]){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');fb('✗ '+o0[a],'var(--err)')}cnt(null,ok,errs);later(ask,700)}};
   const start=()=>{if(go)return;go=true;if(c.delay){$('ctrl').innerHTML='';let d=c.delay;$('stage').innerHTML=`<div class="gi">Пауза</div><div class="donemsg" id="kd">${d}</div>`;const iv=every(()=>{d--;if($('kd'))$('kd').textContent=d;if(d<=0){clearInterval(iv);ask()}},1000)}else ask()};
   $('kr').onclick=start;later(start,c.read*1000)};
  later(story,300)},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){pv.innerHTML='<span style="color:#fff;font-size:14px;line-height:1.5;max-width:230px;text-align:left">Анна купила <b style="color:#E8642C">три</b> жёлтых тюльпана на рынке у вокзала…</span>'}}
);o.order=o.day;return o});


/* Упражнение d72-biggest. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:72,id:'biggest',sk:'spd',title:'Самый<br>большой',
 task:'Круги мелькают на&nbsp;секунду. <b>Нажми самый большой</b>.',
 L:{1:{N:30,n:5,d:.35,goal:24,gt:'24 верных из 30'},2:{N:30,n:8,d:.15,goal:22,gt:'22 верных из 30',d:'8 кругов, разница в размере меньше. Цель — 22.'}},
 desc:'Быстрая оценка размера: сравнить сразу много объектов, не перебирая их по одному.',
 skills:['Скорость восприятия','Глазомер','Быстрое решение'],
 why:'Глазомер — это скорость, с которой мозг сравнивает. Пригодится везде: от выбора очереди до оценки графика.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let r=0,ok=0,errs=0,tgt=-1,can=false;$('stage').innerHTML='<div class="gi" id="kgi">Нажми самый большой</div><div class="karena" id="ka" style="background:transparent;box-shadow:none"></div>';
  const round=()=>{if(r>=c.N){done({ok,errs,N:c.N});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.N);const A=$('ka'),W=A.clientWidth,H0=A.clientHeight,base=34+rnd(8);const sz=[...Array(c.n)].map(()=>base+rnd(Math.round(base*c.d*0.6)));tgt=rnd(c.n);sz[tgt]=Math.round(Math.max(...sz)*(1+c.d));
   const pos=[];sz.forEach(s=>{let x,y,k=0;do{x=s/2+rnd(W-s);y=s/2+rnd(H0-s);k++}while(k<80&&pos.some(p=>Math.hypot(p[0]-x,p[1]-y)<(p[2]+s)/2+6));pos.push([x,y,s])});
   A.innerHTML=pos.map((p,i)=>`<i data-i="${i}" style="width:${p[2]}px;height:${p[2]}px;transform:translate(${p[0]-p[2]/2}px,${p[1]-p[2]/2}px);background:#E8642C"></i>`).join('');can=true;
   later(()=>{if(r&&can)[...A.children].forEach(e=>e.style.background='#9ca3af')},1000)};
  $('ka').onclick=e=>{const el=e.target.closest('i');if(!el||!can)return;can=false;if(+el.dataset.i==tgt){ok++;el.style.background='var(--ok)';fb('✓','var(--ok)')}else{errs++;el.style.background='var(--err)';$('ka').children[tgt].style.background='var(--ok)';fb('✗','var(--err)')}cnt(null,ok,errs);later(round,700)};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{pv.innerHTML=`<span style="position:relative;width:180px;height:140px;display:block">${[...Array(5)].map((_,i)=>`<i style="position:absolute;left:${rnd(70)}%;top:${rnd(65)}%;width:${i?28+rnd(8):46}px;height:${i?28+rnd(8):46}px;border-radius:50%;background:#E8642C"></i>`).join('')}</span>`};f();every(f,1200)}}
);o.order=o.day;return o});


/* Упражнение d73-dualtarget. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:73,id:'dualtarget',sk:'flx',title:'Двойная<br>цель',
 task:'Жми только на <b>оранжевые квадраты</b> и&nbsp;<b>синие круги</b>. Всё остальное пропускай.',
 L:{1:{N:60,dur:900,maxE:4,three:false,gt:'60 фигур, не больше 4 ошибок'},2:{N:60,dur:850,maxE:4,three:true,gt:'60 фигур, не больше 4 ошибок',d:'Три цели: добавляются зелёные треугольники. Не больше 4 ошибок.'}},
 desc:'Удержание сложного правила: цель задана сочетанием признаков, и правило нельзя упростить.',
 skills:['Рабочая память','Контроль','Внимание к сочетаниям'],
 why:'Чем сложнее правило, тем сильнее мозг хочет его упростить и ошибиться. Здесь ты учишься держать сложное условие до конца.',
 labels:['Фигура','Верно','Ошибки'],
 run(done,c){const C={o:'#E8642C',b:'#3B82F6',g:'#22c55e'},F=['c','s','t'];KIT.stream(done,Object.assign({gap:150},c),{gen(){const col='obg'[rnd(3)],f=F[rnd(3)];const go=(col=='o'&&f=='s')||(col=='b'&&f=='c')||(c.three&&col=='g'&&f=='t');
  return{s:`<i style="display:block;width:120px;height:120px;background:${C[col]};border-radius:${f=='c'?'50%':'10px'};${f=='t'?'clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:0;':''}"></i>`,go}},missTxt:'✗ это была цель'})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){const f=()=>{const t=rnd(4);pv.innerHTML=`<i style="display:block;width:70px;height:70px;background:${t<2?'#E8642C':'#6ea8ff'};border-radius:${t%2?'50%':'8px'}"></i>`};f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d74-clocks. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:74,id:'clocks',sk:'att',title:'Другое<br>время',
 task:'Все часы показывают одно время, <b>кроме одних</b>. Найди их.',
 L:{1:{R:10,n:9,cols:3,dm:60,goal:120,limit:300,gt:'10 раундов за 2 минуты'},2:{R:10,n:16,cols:4,dm:5,goal:150,limit:360,gt:'10 раундов за 2,5 минуты',d:'16 часов, и разница всего 5 минут. Цель — 2,5 минуты.'}},
 desc:'Внимание к деталям в сложных образах: сравнить положение двух стрелок сразу у многих объектов.',
 skills:['Внимание к деталям','Зрительное сравнение','Терпение'],
 why:'Стрелочные часы — сложный образ из двух деталей. Найти отличие в нём — хорошая модель проверки графиков, схем и чертежей.',
 labels:['Секунд','Раунд','Ошибки'],
 run(done,c){const clk=(h,m)=>{const ha=(h%12+m/60)*30,ma=m*6;return `<svg viewBox="0 0 40 40" width="80%"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#3b1810" stroke-width="1.5"/><line x1="20" y1="20" x2="${20+9*Math.sin(ha*Math.PI/180)}" y2="${20-9*Math.cos(ha*Math.PI/180)}" stroke="#3b1810" stroke-width="2.6" stroke-linecap="round"/><line x1="20" y1="20" x2="${20+14*Math.sin(ma*Math.PI/180)}" y2="${20-14*Math.cos(ma*Math.PI/180)}" stroke="#E8642C" stroke-width="1.6" stroke-linecap="round"/></svg>`};
  KIT.grid(done,c,{gen(){const h=rnd(12),m=rnd(12)*5,t=rnd(c.n);let d=(h*60+m+(Math.random()<.5?c.dm:-c.dm)+720)%720;return{cols:c.cols,cells:[...Array(c.n)].map((_,i)=>i==t?clk(Math.floor(d/60),d%60):clk(h,m)),t:[t]}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 10 раундов';return x},
 pv(pv){pv.innerHTML='<span style="display:grid;grid-template-columns:repeat(3,44px);gap:8px">'+[...Array(9)].map((_,i)=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff"/><line x1="20" y1="20" x2="20" y2="10" stroke="#3b1810" stroke-width="3"/><line x1="20" y1="20" x2="${i==4?6:33}" y2="20" stroke="#E8642C" stroke-width="2"/></svg>`).join('')+'</span>'}}
);o.order=o.day;return o});


/* Упражнение d75-lastgroup. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:75,id:'lastgroup',sk:'mem',title:'Последний<br>в группе',
 task:'Слова идут потоком: фрукты, цвета, животные. В&nbsp;конце <b>вспомни последнее слово</b> каждой группы.',
 L:{1:{R:10,g:3,n:8,goal:7,gt:'7 из 10'},2:{R:10,g:4,n:12,goal:6,gt:'6 из 10',d:'4 группы и 12 слов. Цель — 6 из 10.'}},
 desc:'Тест «отслеживания»: несколько ячеек памяти обновляются одновременно, каждая по своей категории.',
 skills:['Обновление памяти','Категоризация','Рабочая память'],
 why:'Держать в голове последнее состояние нескольких дел — кто что сказал, где что лежит — это и есть многозадачная память. Тренировка делает её устойчивее.',
 labels:['Поток','Верно','Ошибки'],
 run(done,c){const G=[['Фрукт',['ЯБЛОКО','ГРУША','СЛИВА','ЛИМОН','КИВИ','МАНГО']],['Цвет',['СИНИЙ','КРАСНЫЙ','БЕЛЫЙ','ЖЁЛТЫЙ','СЕРЫЙ','ЗЕЛЁНЫЙ']],['Животное',['КОТ','ВОЛК','ЛИСА','ЗАЯЦ','ЛОСЬ','ЕЖ']],['Город',['ПАРИЖ','РИМ','ВЕНА','ОСЛО','ПРАГА','МИНСК']]];let r=0,ok=0,errs=0;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kst" id="ks" style="min-height:110px;font-size:2.6rem;font-weight:600"></div>';
  const round=()=>{if(r>=c.R){done({ok,errs,N:c.R});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.R);$('ctrl').innerHTML='';const gs=G.slice(0,c.g);$('kgi').textContent=gs.map(g=>g[0]).join(' · ');
   const seq=[];for(let i=0;i<c.n;i++){const g=i<c.g?i:rnd(c.g);seq.push([g,gs[g][1][rnd(6)]])}shuffle(seq);const last=gs.map((_,gi)=>{const f=seq.filter(x=>x[0]==gi);return f[f.length-1]?.[1]});
   seq.forEach((x,i)=>{later(()=>{$('ks').textContent=x[1];pop($('ks'))},300+i*1000);later(()=>$('ks').textContent='',300+i*1000+800)});
   later(()=>{let gi=0,good=true;const ask=()=>{if(gi>=c.g){if(good){ok++;fb('✓','var(--ok)')}else{errs++;fb('✗ было: '+last.join(', '),'var(--err)')}cnt(null,ok,errs);later(round,good?700:1500);return}
     const opts=shuffle([...gs[gi][1]]).slice(0,3);if(!opts.includes(last[gi]))opts[rnd(3)]=last[gi];$('ks').textContent=gs[gi][0]+'?';$('ctrl').innerHTML=`<div class="opts" style="grid-template-columns:repeat(3,1fr)">${opts.map(x=>`<button class="opt big">${x}</button>`).join('')}</div>`;
     $('ctrl').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.textContent!=last[gi])good=false;gi++;ask()}};ask()},300+c.n*1000)};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){const W=['ЯБЛОКО','СИНИЙ','КОТ','ГРУША','БЕЛЫЙ'];let k=0;const f=()=>{pv.innerHTML=`<span class="kpv"><span class="s">${W[k%5]}</span></span>`;k++};f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d76-smaller. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:76,id:'smaller',sk:'spd',title:'Стало<br>меньше',
 task:'Числа идут одно за&nbsp;другим. Жми, когда число <b>меньше предыдущего</b>.',
 L:{1:{N:40,dur:1500,maxE:3,two:false,gt:'40 чисел, не больше 3 ошибок'},2:{N:40,dur:1000,maxE:3,two:true,gt:'40 двузначных чисел, не больше 3 ошибок',d:'По 1 секунде, числа двузначные. Не больше 3 ошибок.'}},
 desc:'Сравнение с тем, что было: каждое число держится в памяти ровно до следующего.',
 skills:['Рабочая память','Скорость сравнения','Внимание'],
 why:'Следить за динамикой — цена выросла или упала, стало лучше или хуже — нужно постоянно. Это мини-тренировка такого отслеживания.',
 labels:['Число','Верно','Ошибки'],
 run(done,c){let p=null;KIT.stream(done,Object.assign({gap:150},c),{gen(){const x=c.two?10+rnd(90):1+rnd(9);const go=p!=null&&x<p;p=x;return{s:`<span style="font-size:6rem">${x}</span>`,go}},missTxt:'✗ было меньше'})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){let p=5;const f=()=>{const x=1+rnd(9);pv.innerHTML=`<span style="font-size:60px;color:${x<p?'#4ade80':'#fff'}">${x}</span>`;p=x};f();every(f,900)}}
);o.order=o.day;return o});


/* Упражнение d77-bgcolor. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:77,id:'bgcolor',sk:'flx',title:'Цвет<br>фона',
 task:'Слово написано на&nbsp;цветном фоне. Нажми <b>цвет ФОНА</b>, а&nbsp;не слово.',
 L:{1:{T:60,goal:22,ink:false,gt:'22 верных за 60 секунд'},2:{T:60,goal:20,ink:true,gt:'20 верных за 60 секунд',d:'Буквы тоже цветные и не совпадают с фоном. Цель — 20.'}},
 desc:'Усложнённый Струп: три источника цвета спорят — слово, буквы и фон.',
 skills:['Контроль внимания','Подавление помех','Гибкость'],
 why:'Чем больше противоречивых сигналов, тем сильнее нагрузка на контроль внимания. Это продвинутая версия упражнения первого дня.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const C=COL.slice(0,4);KIT.quiz(done,c,{gen(){const bg=rnd(4);let w;do{w=rnd(4)}while(w==bg);let ink=-1;if(c.ink)do{ink=rnd(4)}while(ink==bg||ink==w);
  return{s:`<span style="padding:26px 22px;border-radius:8px;background:${C[bg].c};color:${ink>=0?C[ink].c:'#fff'};font-size:2rem;font-weight:700">${C[w].n}</span>`,o:C.map(x=>x.n),a:bg,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>({s:'<span style="padding:12px 14px;border-radius:6px;background:#3B82F6;color:#fff;font-size:20px">КРАСНЫЙ</span>',o:['КРАСНЫЙ','СИНИЙ'],a:1,cols:2}),2000)}}
);o.order=o.day;return o});


/* Упражнение d78-jump. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:78,id:'jump',sk:'att',title:'Двойной<br>прыжок',
 task:'Точка идёт по&nbsp;кругу шаг за&nbsp;шагом. Иногда она <b>прыгает через шаг</b> — жми в&nbsp;этот момент.',
 L:{1:{N:120,dur:1100,maxE:4,p:.08,gt:'2 минуты, не больше 4 ошибок'},2:{N:180,dur:1000,maxE:4,p:.05,gt:'3 минуты, не больше 4 ошибок',d:'Дольше, и прыжков меньше — внимание засыпает сильнее. Не больше 4 ошибок.'}},
 desc:'Тест часов Макворта — классика для бдительности: долго следить за однообразным и поймать редкое отклонение.',
 skills:['Бдительность','Устойчивое внимание','Терпение'],
 why:'Этот тест придумали для операторов радаров: внимание на однообразном падает через несколько минут. Тренировка учит держать его дольше.',
 labels:['Шаг','Верно','Ошибки'],
 run(done,c){let pos=0;$('stage').innerHTML='';const R=12;KIT.stream(done,Object.assign({gap:0},c),{btn:'Прыжок!',gen(){const j=Math.random()<c.p;pos=(pos+(j?2:1))%R;
  return{s:`<div style="position:relative;width:230px;height:230px">${[...Array(R)].map((_,i)=>{const a=i/R*2*Math.PI;return `<i class="dot" style="position:absolute;left:${115+95*Math.sin(a)-9}px;top:${115-95*Math.cos(a)-9}px;width:18px;height:18px;background:${i==pos?'#E8642C':'rgba(59,24,16,.15)'}"></i>`}).join('')}</div>`,go:j}},missTxt:'✗ был прыжок',faTxt:'✗ прыжка не было'})},
 result(r,c){const x=KIT.rErr(r,c);x.lbl=`верных из ${r.N}`;return x},
 pv(pv){let p=0;const f=()=>{p=(p+(Math.random()<.15?2:1))%12;pv.innerHTML=`<span style="position:relative;width:140px;height:140px;display:block">${[...Array(12)].map((_,i)=>{const a=i/12*6.283;return `<i style="position:absolute;left:${70+56*Math.sin(a)-6}px;top:${70-56*Math.cos(a)-6}px;width:12px;height:12px;border-radius:50%;background:${i==p?'#E8642C':'rgba(255,255,255,.2)'}"></i>`}).join('')}</span>`};f();every(f,600)}}
);o.order=o.day;return o});


/* Упражнение d79-delayed. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:79,id:'delayed',sk:'mem',title:'Через<br>минуту',
 task:'Запомни 6 фигур. Потом минута другого упражнения. Потом <b>найди свои фигуры</b>.',
 L:{1:{n:6,all:12,goal:5,gt:'найти 5 из 6'},2:{n:9,all:18,goal:7,gt:'найти 7 из 9',d:'9 фигур среди 18. Цель — найти 7.'}},
 desc:'Отсроченная память: удержать информацию, пока мозг занят другим делом. Это уже не рабочая, а долговременная память в самом начале пути.',
 skills:['Отсроченная память','Устойчивость к помехам','Узнавание'],
 why:'Мы редко забываем сразу — забываем, когда отвлеклись. Эта тренировка проверяет память именно в таких, жизненных условиях.',
 labels:['Секунд','Найдено','Ошибки'],
 run(done,c){const S=['★','●','▲','◆','✚','♥','☾','■','✿','⬟','♣','♠','✺','⬢','✜','❦','♞','⌘'];const all=shuffle([...S]).slice(0,c.all),mem=all.slice(0,c.n);let ok=0,errs=0;
  $('stage').innerHTML=`<div class="gi">Запоминай</div><div class="kchips">${mem.map(x=>`<span style="font-size:2.2rem;padding:12px 16px;color:var(--orange)">${x}</span>`).join('')}</div>`;cnt(10,0,0);
  countdown(10,()=>{const C=COL.slice(0,4);let ok2=0;KIT.quiz(()=>{stopAll();
    $('stage').innerHTML=`<div class="gi">Отметь ${c.n} своих фигур</div><div class="kchips pick" id="kc">${shuffle([...all]).map(x=>`<button style="font-size:2rem;min-width:62px">${x}</button>`).join('')}</div>`;$('ctrl').innerHTML='<button class="opt big wide" id="kd">Готово</button>';cnt('—',0,0);bar(1);
    $('kc').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;b.disabled=true;if(mem.includes(b.textContent)){ok++;b.className='ok';SND.ok()}else{errs++;b.className='er';SND.err()}cnt(null,ok,errs);if(ok==c.n)later(()=>done({ok,errs}),400)};
    $('kd').onclick=()=>done({ok,errs})},{T:60},{gen(){const ink=rnd(4);let w;do{w=rnd(4)}while(w==ink);return{gi:'Пока — тест Струпа: цвет букв',s:`<span class="w" style="color:${C[ink].c}">${C[w].n}</span>`,o:C.map(x=>x.n),a:ink,cols:2}}})})},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Найдено ${r.ok} — нужно ${c.goal}`;x.lbl=`из ${c.n}`;x.stats=[[r.errs,'Ошибки'],[c.goal,'Цель уровня']];return x},
 pv(pv){pv.innerHTML='<span class="kpv"><span class="s" style="color:#E8642C;font-size:34px">★ ● ▲<br>◆ ✚ ♥</span></span>'}}
);o.order=o.day;return o});


/* Упражнение d80-sameletter. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:80,id:'sameletter',sk:'spd',title:'Одна<br>буква?',
 task:'Две буквы: большая и&nbsp;маленькая. <b>Это одна и&nbsp;та же буква</b>?',
 L:{1:{T:60,goal:35,sim:false,gt:'35 верных за 60 секунд'},2:{T:60,goal:30,sim:true,gt:'30 верных за 60 секунд',d:'Добавляются похожие пары: Ш и щ, З и э. Цель — 30.'}},
 desc:'Тест Познера: мозг сравнивает буквы не по виду, а по имени — это шаг от зрения к смыслу.',
 skills:['Скорость обработки','Распознавание','Точность'],
 why:'«А» и «а» выглядят по-разному, но значат одно. Скорость такого перехода от формы к смыслу лежит в основе беглого чтения.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){const L='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ',P=[['Ш','щ'],['З','э'],['И','й'],['Е','ё'],['Ц','щ'],['Б','ь'],['Ь','ъ']];KIT.quiz(done,c,{gen(){const same=Math.random()<.5;let a=L[rnd(L.length)],b;
  if(same)b=a.toLowerCase();else if(c.sim&&Math.random()<.6){const p=P[rnd(P.length)];a=p[0];b=p[1]}else{do{b=L[rnd(L.length)].toLowerCase()}while(b==a.toLowerCase())}
  return{s:`<span style="font-size:5rem;letter-spacing:.2em">${a}${b}</span>`,o:['Одна','Разные'],a:same?0:1,cols:2}}})},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных за ${c.T} секунд`;return x},
 pv(pv){KIT.pv(pv,()=>{const s=Math.random()<.5;return{s:`<span style="font-size:52px;letter-spacing:.2em">${s?'Аа':'Шщ'}</span>`,o:['Одна','Разные'],a:s?0:1,cols:2}},1300)}}
);o.order=o.day;return o});


/* Упражнение d81-twocount. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:81,id:'twocount',sk:'flx',title:'Два<br>счётчика',
 task:'Оранжевые и&nbsp;синие вспышки идут вперемешку. <b>Считай их отдельно</b>. В&nbsp;конце введи оба числа.',
 L:{1:{N:10,cols:2,max:8,goal:7,gt:'7 из 10'},2:{N:10,cols:3,max:6,goal:6,gt:'6 из 10',d:'Три цвета: оранжевый, синий и зелёный. Цель — 6 из 10.'}},
 desc:'Параллельный счёт: два независимых счётчика в рабочей памяти, которые нельзя смешать.',
 skills:['Рабочая память','Переключение','Концентрация'],
 why:'Вести два подсчёта сразу — это модель любой работы «на два фронта». Мозг учится не путать нити.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){const C=['#E8642C','#3B82F6','#22c55e'],Nm=['оранжевых','синих','зелёных'];let r=0,ok=0,errs=0;
  $('stage').innerHTML='<div class="gi" id="kgi"></div><div class="dot" id="kf" style="width:140px;height:140px;background:rgba(59,24,16,.08)"></div>';
  const round=()=>{if(r>=c.N){done({ok,errs,N:c.N});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.N);$('ctrl').innerHTML='';$('kgi').textContent='Считай';const n=[...Array(c.cols)].map(()=>2+rnd(c.max-1)),ev=shuffle(n.flatMap((k,i)=>Array(k).fill(i)));let t=400;
   ev.forEach(i=>{later(()=>{$('kf').style.background=C[i];SND.tick()},t);later(()=>$('kf').style.background='rgba(59,24,16,.08)',t+300);t+=600});
   later(()=>{const v=Array(c.cols).fill(0);$('kgi').textContent='Сколько было?';$('ctrl').innerHTML=`<div class="kcnt">${n.map((_,i)=>`<div><span style="color:${C[i]}">${Nm[i]}</span><button data-i="${i}" data-d="-1">−</button><b id="kv${i}">0</b><button data-i="${i}" data-d="1">+</button></div>`).join('')}</div><button class="opt big wide" id="kd" style="margin-top:12px">Готово</button>`;
    $('ctrl').querySelector('.kcnt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;v[i]=Math.max(0,Math.min(15,v[i]+ +b.dataset.d));$('kv'+i).textContent=v[i]};
    $('kd').onclick=()=>{$('kd').onclick=null;if(v.join()==n.join()){ok++;fb('✓','var(--ok)')}else{errs++;fb('✗ было: '+n.join(' и '),'var(--err)')}cnt(null,ok,errs);later(round,1100)}},t+300)};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${r.N} — нужно ${c.goal}`;return x},
 pv(pv){pv.innerHTML='<i class="dot" id="pf" style="width:80px;height:80px;background:#E8642C"></i>';every(()=>{const e=$('pf');if(e)e.style.background=Math.random()<.5?'#E8642C':'#6ea8ff'},500)}}
);o.order=o.day;return o});


/* Упражнение d82-blink. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:82,id:'blink',sk:'att',title:'Где<br>мигнуло',
 task:'Смотри в&nbsp;центр. Одна из точек на&nbsp;миг вспыхнет — <b>нажми, где это было</b>.',
 L:{1:{N:20,n:8,ms:150,goal:16,gt:'16 из 20'},2:{N:20,n:12,ms:80,goal:15,gt:'15 из 20',d:'Вспышка короче, точек больше. Цель — 15 из 20.'}},
 desc:'Периферийное зрение: заметить событие краем глаза, не переводя взгляд.',
 skills:['Периферийное внимание','Поле зрения','Скорость реакции'],
 why:'Тренировка «полезного поля зрения» — одна из немногих, для которых показан эффект в реальной жизни, например на безопасность за рулём.',
 labels:['Раунд','Верно','Ошибки'],
 run(done,c){let r=0,ok=0,errs=0,tgt=-1,can=false;const S=280,R=110;$('stage').innerHTML=`<div id="kb" style="position:relative;width:${S}px;height:${S}px"><b style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:2rem">+</b>${[...Array(c.n)].map((_,i)=>{const a=i/c.n*6.283;return `<i data-i="${i}" class="dot" style="position:absolute;left:${S/2+R*Math.sin(a)-17}px;top:${S/2-R*Math.cos(a)-17}px;width:34px;height:34px;background:rgba(59,24,16,.12)"></i>`}).join('')}</div>`;const D=[...$('kb').querySelectorAll('i')];
  const round=()=>{if(r>=c.N){done({ok,errs,N:c.N});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.N);D.forEach(d=>d.style.background='rgba(59,24,16,.12)');can=false;tgt=rnd(c.n);
   later(()=>{D[tgt].style.background='#E8642C';later(()=>{D[tgt].style.background='rgba(59,24,16,.12)';can=true},c.ms)},600+rnd(900))};
  $('kb').onclick=e=>{const d=e.target.closest('i');if(!d||!can)return;can=false;if(+d.dataset.i==tgt){ok++;d.style.background='var(--ok)';fb('✓','var(--ok)')}else{errs++;d.style.background='var(--err)';D[tgt].style.background='var(--ok)';fb('✗','var(--err)')}cnt(null,ok,errs);later(round,700)};
  later(round,300)},
 result(r,c){const x=KIT.rOk(r,c);x.lbl=`верных из ${c.N}`;return x},
 pv(pv){const f=()=>{const t=rnd(8);pv.innerHTML=`<span style="position:relative;width:150px;height:150px;display:block"><b style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff">+</b>${[...Array(8)].map((_,i)=>{const a=i/8*6.283;return `<i style="position:absolute;left:${75+58*Math.sin(a)-9}px;top:${75-58*Math.cos(a)-9}px;width:18px;height:18px;border-radius:50%;background:${i==t?'#E8642C':'rgba(255,255,255,.15)'}"></i>`}).join('')}</span>`};f();every(f,900)}}
);o.order=o.day;return o});


/* Упражнение d83-wordplace. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:83,id:'wordplace',sk:'mem',title:'Слово<br>и место',
 task:'Слова появляются в&nbsp;разных клетках. Потом покажем слово — <b>нажми, где оно было</b>.',
 L:{1:{n:6,goal:5,gt:'5 из 6'},2:{n:9,goal:7,gt:'7 из 9',d:'9 слов. Цель — 7 верных.'}},
 desc:'Связь «слово — место»: память, которая помогает вспомнить, где на странице или в комнате была нужная вещь.',
 skills:['Пространственная память','Ассоциации','Концентрация'],
 why:'«Это было где-то слева внизу на второй странице» — мы помним место, даже если забыли детали. Тренировка усиливает эту опору памяти.',
 labels:['Шаг','Верно','Ошибки'],
 run(done,c){const W=['КОТ','МОСТ','ЛУНА','ЧАЙ','ЗОНТ','РЕКА','ПЕРО','КЛЮЧ','СОВА','ШАРФ','ЛАМПА','ГОРА'];const w=shuffle([...W]).slice(0,c.n),pos=shuffle([...Array(9).keys()]).slice(0,c.n);let k=0,ok=0,errs=0;
  $('stage').innerHTML='<div class="gi" id="kgi">Запоминай</div><div class="kgr" id="kg" style="grid-template-columns:repeat(3,1fr);max-width:300px">'+'<button style="font-size:.95rem"></button>'.repeat(9)+'</div>';const B=$('kg').children;
  w.forEach((x,i)=>{later(()=>{B[pos[i]].textContent=x;B[pos[i]].style.background='#fff'},300+i*1300);later(()=>{B[pos[i]].textContent='';B[pos[i]].style.background=''},300+i*1300+1100)});
  const ask=shuffle([...Array(c.n).keys()]);let can=false;
  const next=()=>{if(k>=c.n){done({ok,errs,N:c.n});return}const i=ask[k++];cnt(`${k}/${c.n}`);$('kgi').innerHTML=`Где было <b>${w[i]}</b>?`;[...B].forEach(b=>b.style.outline='');can=i+1};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||!can)return;const i=can-1;can=false;if([...B].indexOf(b)==pos[i]){ok++;b.style.outline='3px solid var(--ok)';fb('✓','var(--ok)')}else{errs++;b.style.outline='3px solid var(--err)';B[pos[i]].style.outline='3px solid var(--ok)';fb('✗','var(--err)')}cnt(null,ok,errs);later(next,800)};
  later(next,300+c.n*1300+300)},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Верно ${r.ok} из ${c.n} — нужно ${c.goal}`;x.lbl=`из ${c.n}`;return x},
 pv(pv){let k=0;const W=['КОТ','ЛУНА','ЧАЙ','ЗОНТ'],P=[0,4,8,2];const f=()=>{KIT.pvGrid(pv,[...Array(9)].map((_,i)=>i==P[k%4]?`<span style="font-size:10px">${W[k%4]}</span>`:''),3,[]);k++};f();every(f,900)}}
);o.order=o.day;return o});


/* Упражнение d84-numpair. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:84,id:'numpair',sk:'spd',title:'Пара<br>чисел',
 task:'Среди шести чисел два одинаковых. <b>Нажми на&nbsp;оба</b>.',
 L:{1:{T:60,d:3,goal:15,gt:'15 пар за 60 секунд'},2:{T:60,d:4,goal:12,gt:'12 пар за 60 секунд',d:'Четырёхзначные числа. Цель — 12 пар.'}},
 desc:'Быстрое сравнение многозначных чисел: найти совпадение среди похожих.',
 skills:['Скорость сравнения','Внимание к цифрам','Точность'],
 why:'Номера заказов, суммы, коды — сверять их приходится постоянно. Чем быстрее глаз ловит совпадение, тем меньше рутина отнимает сил.',
 labels:['Секунд','Пары','Ошибки'],
 run(done,c){let ok=0,errs=0,v=[],pick=-1;$('stage').innerHTML='<div class="gi">Найди два одинаковых</div><div class="kgr" id="kg" style="grid-template-columns:repeat(2,1fr);max-width:300px"></div>';
  const lo=10**(c.d-1);const next=()=>{const base=lo+rnd(9*lo);v=[base];while(v.length<5){let x=base;const s=String(base).split('');const i=rnd(c.d);let d;do{d=rnd(10)}while(d==+s[i]||(i==0&&d==0));s[i]=d;x=+s.join('');if(!v.includes(x))v.push(x)}v.push(base);v=shuffle(v);pick=-1;
   $('kg').innerHTML=v.map(x=>`<button style="aspect-ratio:2.4;font-size:1.6rem">${x}</button>`).join('')};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('dn'))return;const i=[...$('kg').children].indexOf(b);if(pick<0){pick=i;b.classList.add('dn');return}
   if(v[pick]==v[i]){ok++;b.classList.add('dn');fb('✓','var(--ok)');cnt(null,ok);later(next,250)}else{errs++;shake(b);$('kg').children[pick].classList.remove('dn');pick=-1;fb('✗','var(--err)');cnt(null,null,errs)}};
  cnt(c.T,0,0);countdown(c.T,()=>done({ok,errs}));next()},
 result(r,c){const x=KIT.rOk(r,c);x.gap=`Найдено ${r.ok} — нужно ${c.goal}`;x.lbl=`пар за ${c.T} секунд`;return x},
 pv(pv){KIT.pvGrid(pv,['472','427','742','472','247','724'],2,[0,3])}}
);o.order=o.day;return o});


/* Упражнение d85-norepeat. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:85,id:'norepeat',sk:'flx',title:'Не<br>повторяйся',
 task:'Каждый раз нажимай на&nbsp;<b>новую фигуру</b> — ту, что ещё не&nbsp;нажимал. Фигуры перемешиваются после каждого нажатия.',
 L:{1:{n:6,maxE:1,R:3,gt:'не больше 1 повтора'},2:{n:9,maxE:1,R:3,gt:'9 фигур, не больше 1 повтора',d:'9 фигур. Не больше 1 повтора за все раунды.'}},
 desc:'Самоупорядоченный поиск: мозг сам ведёт учёт сделанного, без подсказок и без порядка.',
 skills:['Рабочая память','Планирование','Самоконтроль'],
 why:'Обойти все магазины из списка, обзвонить всех клиентов, никого не повторив, — это та же задача. Она тренирует внутренний «чек-лист».',
 labels:['Раунд','Нажато','Повторы'],
 run(done,c){const S=['★','●','▲','◆','✚','♥','☾','■','✿'].slice(0,c.n);let r=0,errs=0,used=new Set(),tot=0;$('stage').innerHTML='<div class="gi" id="kgi"></div><div class="kgr" id="kg" style="grid-template-columns:repeat(3,1fr);max-width:280px"></div>';
  const draw=()=>{$('kg').innerHTML=shuffle([...S]).map(x=>`<button style="font-size:2.2rem;color:var(--orange)">${x}</button>`).join('');$('kgi').textContent=`Нажато ${used.size} из ${c.n}`};
  const round=()=>{if(r>=c.R){done({errs,ok:tot,N:c.R});return}r++;used=new Set();cnt(r,0,errs);bar(1-(r-1)/c.R);draw()};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=b.textContent;tot++;if(used.has(x)){errs++;fb('✗ эта уже была','var(--err)');cnt(null,null,errs)}else{used.add(x);SND.ok()}cnt(null,used.size);
   if(used.size==c.n){fb('✓','var(--ok)');later(round,500)}else draw()};
  later(round,300)},
 result(r,c){return{pass:r.errs<=c.maxE,gap:`Повторов ${r.errs} — можно не больше ${c.maxE}`,num:r.errs,unit:'',lbl:'повторов',score:r.errs,low:true,txt:'',sci:'',stats:[[c.R,'Раунды'],[c.maxE,'Повторов можно']]}},
 pv(pv){const f=()=>KIT.pvGrid(pv,shuffle(['★','●','▲','◆','✚','♥']),3,[rnd(6)]);f();every(f,800)}}
);o.order=o.day;return o});


/* Упражнение d86-twins. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:86,id:'twins',sk:'att',title:'Найди<br>близнецов',
 task:'Среди 12 узоров <b>два одинаковых</b>. Найди их.',
 L:{1:{R:10,n:12,goal:180,limit:400,gt:'10 раундов за 3 минуты'},2:{R:10,n:20,goal:240,limit:480,gt:'20 узоров, 10 раундов за 4 минуты',d:'20 узоров в каждом раунде. Цель — 4 минуты.'}},
 desc:'Сложный зрительный поиск: сравнить много образов попарно и найти точное совпадение.',
 skills:['Зрительное сравнение','Внимание к деталям','Стратегия поиска'],
 why:'Чтобы найти пару, нужна стратегия: глаз выбирает признак и отсеивает лишнее. Так тренируется не только внимание, но и умение искать системно.',
 labels:['Секунд','Раунд','Ошибки'],
 run(done,c){const C=['#E8642C','#3B82F6','#22c55e','#facc15'];const pat=()=>[...Array(4)].map(()=>rnd(4));const html=p=>`<span style="display:grid;grid-template-columns:1fr 1fr;gap:2px;width:70%;aspect-ratio:1">${p.map(x=>`<i style="background:${C[x]};border-radius:2px"></i>`).join('')}</span>`;
  let pick=-1;KIT.grid(done,c,{gen(){const P=[];while(P.length<c.n-1){const p=pat();if(!P.some(q=>q.join()==p.join()))P.push(p)}const t=rnd(c.n-1);P.push([...P[t]]);const o=shuffle([...P.keys()]);const ps=o.map(i=>P[i]);const a=o.indexOf(t),b=o.indexOf(c.n-1);
   return{cols:4,cells:ps.map(html),t:[a,b]}}})},
 result(r,c){const x=KIT.rTime(r,c);x.lbl='на 10 раундов';return x},
 pv(pv){const C=['#E8642C','#6ea8ff','#4ade80','#facc15'];pv.innerHTML=`<span style="display:grid;grid-template-columns:repeat(4,34px);gap:6px">${[...Array(8)].map((_,k)=>`<span style="display:grid;grid-template-columns:1fr 1fr;gap:2px;height:34px">${[...Array(4)].map((_,j)=>`<i style="background:${C[(k==1||k==6)?j:(k+j*3)%4]}"></i>`).join('')}</span>`).join('')}</span>`}}
);o.order=o.day;return o});


/* Упражнение d88-speedup. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:88,id:'speedup',sk:'spd',title:'Ускорение',
 task:'Жми на&nbsp;каждый сигнал. Они идут <b>всё быстрее</b> — держись, сколько сможешь.',
 L:{1:{goal:60,red:false,gt:'продержаться 60 сигналов'},2:{goal:50,red:true,gt:'продержаться 50 сигналов',d:'Два цвета: на красный не жми. Цель — 50 сигналов.'}},
 desc:'Предел скорости реакции: найти свой потолок и постепенно отодвигать его.',
 skills:['Скорость реакции','Выносливость внимания','Контроль'],
 why:'Скорость не растёт, если всегда работать в удобном темпе. Здесь ты каждый раз доходишь до своего предела — и мозг понемногу подстраивается.',
 labels:['Сигнал','Держишься','Ошибки'],
 run(done,c){let k=0,ok=0,errs=0,q=null,tapped=false;$('stage').innerHTML='<div class="kst" id="ks"></div>';$('ctrl').innerHTML='<button class="opt big wide" id="kb">Жми!</button>';
  const step=()=>{if(errs>=3){done({ok,errs});return}k++;const dur=Math.max(280,1100-k*12);const red=c.red&&Math.random()<.25;q={red};tapped=false;cnt(k,ok,errs);$('ks').innerHTML=`<span class="dot" style="width:130px;height:130px;background:${red?'#ef4444':'#22c55e'}"></span>`;
   later(()=>{if(!tapped&&!red){errs++;fb('✗ не успел','var(--err)')}else if(!tapped&&red)ok++;cnt(null,ok,errs);$('ks').innerHTML='';q=null;later(step,180)},dur)};
  $('kb').onclick=()=>{if(!q||tapped)return;tapped=true;if(q.red){errs++;fb('✗ на красный','var(--err)')}else{ok++;fb('✓','var(--ok)')}cnt(null,ok,errs)};
  later(step,600)},
 result(r,c){return{pass:r.ok>=c.goal,gap:`Ты продержался ${r.ok} — нужно ${c.goal}`,num:r.ok,unit:'',lbl:'сигналов',score:r.ok,low:false,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal,'Цель уровня']]}},
 pv(pv){let k=0;const f=()=>{pv.innerHTML=`<span class="dot" style="width:${60+(k%5)*8}px;height:${60+(k%5)*8}px;background:#4ade80"></span>`;k++};f();every(f,400)}}
);o.order=o.day;return o});


/* Упражнение d90-control. Этот блок можно менять отдельно */
(window.DEMA_EX=window.DEMA_EX||[]).push(function(H){const {$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT}=H;const o=(
{day:90,id:'control90',sk:'att',one:true,title:'Итоговый<br>тест',
 task:'Три месяца позади. 4 мини-упражнения по&nbsp;30 секунд — <b>сравни себя с&nbsp;началом</b>.',
 L:{1:{gt:'пройти 4 части теста'},2:{gt:'пройти 4 части теста'}},
 desc:'Контрольный замер четырёх направлений: внимание, гибкость, память и скорость. Те же задания, что и в прошлый раз, — поэтому рост видно честно.',
 skills:['Внимание','Гибкость','Память','Скорость'],
 why:'Тренировка работает, когда видно результат. Контрольный тест сравнивает тебя с тобой: никаких средних по больнице, только твой собственный путь.',
 labels:['Секунд','Верно','Ошибки'],
 run(done,c){KIT.control(done,c,90)},
 result(r,c){return{pass:true,gap:'',num:'4',unit:'/4',lbl:'части пройдены',score:4,low:false,txt:'',sci:'',stats:[['4','Части'],['30с','Каждая']]}},
 pv(pv){KIT.pvGrid(pv,['1','С','2',window.DEMA_IC('bolt')],2,[0,3])}}
);o.order=o.day;return o});


/* ЯДРО ТРЕНАЖЁРА. Запускается, когда загружены все блоки страницы */
window.DEMA_RUN=function(){

{
const $=i=>document.getElementById(i);
try{if(localStorage.getItem('dema-paid')==='1')document.body.classList.add('paid')}catch(e){}
let cur=0,lv=1,timers=[];
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let best=ls.get('dema-best',{});
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const every=(f,ms)=>{const t=setInterval(f,ms);timers.push(t);return t};
const stopAll=()=>{document.getElementById('fx')?.remove();timers.forEach(clearTimeout);timers=[];document.onkeydown=null};
const show=id=>{document.body.classList.toggle('ingame',id=='s-game'||id=='s-brain');document.body.classList.toggle('full',id=='s-intro'||id=='s-hello'||id=='s-tlist');document.body.classList.toggle('hello',id=='s-hello');document.body.classList.toggle('onres',id=='s-res');document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id==id));window.scrollTo(0,0)};
const cnt=(a,b,c)=>{if(a!=null)$('c0').textContent=a;if(b!=null)$('c1').textContent=b;if(c!=null)$('c2').textContent=c};
const bar=p=>$('bar').style.width=Math.max(0,Math.min(1,p))*100+'%';
const fb=(t,c)=>{$('fb').textContent=t;$('fb').style.color=c||'';if(c&&c.includes('--ok'))SND.ok();else if(c&&c.includes('--err'))SND.err()};
const pop=el=>{if(!el)return;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const rnd=n=>Math.random()*n|0;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const level=(v,lvls,low)=>lvls.find(l=>low?v<=l.v:v>=l.v)||lvls[lvls.length-1];
const plural=(n,a,b,c)=>{n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m==1?a:m>1&&m<5?b:c};
function countdown(total,end){const t0=performance.now();let lt=-1;every(()=>{const left=Math.max(0,total-(performance.now()-t0)/1000);const cl=Math.ceil(left);if(cl<=5&&cl>0&&cl!==lt){lt=cl;SND.tick()}cnt(cl);bar(left/total);if(left<=0){stopAll();end()}},100)}

const now=new Date();
const dayNo=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
const dateStr=now.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
let day=ls.get('dema-day',{});if(day.d!==dayNo)day={d:dayNo};
const st=id=>day[id]||(day[id]={});
const saveDay=()=>ls.set('dema-day',day);

const COL=[{n:'КРАСНЫЙ',c:'#EF4444'},{n:'СИНИЙ',c:'#3B82F6'},{n:'ЗЕЛЁНЫЙ',c:'#22C55E'},{n:'ЖЁЛТЫЙ',c:'#CA8A04'},{n:'ФИОЛЕТОВЫЙ',c:'#8B5CF6'},{n:'ЧЁРНЫЙ',c:'#111111'}];

/* ===== KIT: общие шаблоны упражнений ===== */
const KIT={
 // Раунды с выбором ответа. c.T — секунды (по времени) или c.N — число раундов. o.gen(k) → {s:стимул, o:[варианты], a:индекс верного, cols, gi, hide:мс, mask, wait:мс}
 quiz(done,c,o){let ok=0,errs=0,k=0,q=null,t0=0,rts=[];
  $('stage').innerHTML='<div class="kq"><div class="gi kgi" id="kgi"></div><div class="ks" id="ks"></div></div>';$('ctrl').innerHTML='<div class="opts kop" id="ko"></div>';
  const fin=()=>done({ok,errs,N:c.N||k,rt:avg(rts)});
  const next=()=>{if(c.N&&k>=c.N){fin();return}k++;if(c.N){cnt(k);bar(1-(k-1)/c.N)}q=o.gen(k,c);
   $('kgi').innerHTML=q.gi||'';$('ks').innerHTML=q.s;pop($('ks'));const O=$('ko');O.style.gridTemplateColumns=`repeat(${q.cols||Math.min(q.o.length,2)},1fr)`;
   O.innerHTML=q.o.map((x,i)=>`<button class="opt big" data-i="${i}">${x}</button>`).join('');t0=performance.now();
   if(q.hide){const qq=q;later(()=>{if(q===qq)$('ks').innerHTML=q.mask||''},q.hide)}
   if(q.play){O.style.visibility='hidden';q.play(()=>{O.style.visibility='';t0=performance.now()})}else if(q.wait){O.style.visibility='hidden';later(()=>{O.style.visibility='';t0=performance.now()},q.wait)}else O.style.visibility=''};
  $('ko').onclick=e=>{const b=e.target.closest('button');if(!b||!q||$('ko').style.visibility=='hidden')return;const i=+b.dataset.i;rts.push(performance.now()-t0);
   if(i===q.a){ok++;b.classList.add('ok');fb('✓','var(--ok)')}else{errs++;b.classList.add('err');shake(b);fb(q.why||'✗','var(--err)');$('ko').children[q.a]?.classList.add('ok')}
   q=null;cnt(null,ok,errs);later(next,i===undefined?0:300)};
  if(c.T){cnt(c.T,0,0);countdown(c.T,fin)}else cnt(1,0,0);next()},
 // Поток сигналов: жми только на нужные. o.gen(k) → {s, go:true/false}. c.N, c.dur, c.gap
 stream(done,c,o){let k=0,hit=0,fa=0,miss=0,cr=0,q=null,tapped=false,t0=0,rts=[];
  $('stage').innerHTML='<div class="kst" id="ks"></div>';$('ctrl').innerHTML=`<button class="opt big wide" id="kb">${o.btn||'Жми!'}</button>`;
  const step=()=>{if(k>=c.N){done({ok:hit+cr,hit,fa,miss,errs:fa+miss,N:c.N,rt:avg(rts)});return}k++;cnt(k);bar(1-k/c.N);q=o.gen(k,c);tapped=false;$('ks').innerHTML=q.s;pop($('ks'));t0=performance.now();
   const dur=typeof c.dur=='function'?c.dur(k):c.dur;
   later(()=>{if(q.go&&!tapped){miss++;fb(o.missTxt||'✗ пропустил','var(--err)')}else if(!q.go&&!tapped)cr++;cnt(null,hit+cr,fa+miss);$('ks').innerHTML='';q=null;later(step,typeof c.gap=='function'?c.gap(k):(c.gap??250))},dur)};
  $('kb').onclick=()=>{if(!q||tapped)return;tapped=true;rts.push(performance.now()-t0);const b=$('kb');if(q.go){hit++;b.classList.add('ok');fb('✓','var(--ok)')}else{fa++;b.classList.add('err');shake(b);fb(o.faTxt||'✗ здесь не жми','var(--err)')}cnt(null,hit+cr,fa+miss);later(()=>b.className='opt big wide',150)};
  cnt(1,0,0);later(step,500)},
 // Сетка: нажимай нужные клетки. o.gen(r) → {cells:[html], cols, t:[индексы] , ordered}. c.R раундов; результат — время или ошибки
 grid(done,c,o){let r=0,errs=0,found=0,q=null,need=0,t0=performance.now();
  $('stage').innerHTML='<div class="gi kgi" id="kgi"></div><div class="kgr" id="kg"></div>';
  const fin=(to)=>done({time:+((performance.now()-t0)/1000).toFixed(1),errs,ok:found,timeout:false,to,N:c.R});
  const next=()=>{if(r>=(c.R||1)){fin();return}r++;q=o.gen(r,c);need=0;const g=$('kg');g.style.gridTemplateColumns=`repeat(${q.cols},1fr)`;g.className='kgr'+(q.cols>6?' sm':'');
   g.innerHTML=q.cells.map((x,i)=>`<button data-i="${i}" style="${q.st?.[i]||''}">${x}</button>`).join('');$('kgi').innerHTML=q.gi?q.gi(0):'';if(c.R>1)cnt(null,r);};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||!q||b.classList.contains('dn'))return;const i=+b.dataset.i;
   const ok=q.ordered?i===q.t[need]:q.t.includes(i);
   if(ok){need++;found++;b.classList.add('dn');SND.ok();$('kgi').innerHTML=q.gi?q.gi(need):'';if(need>=q.t.length){q=null;later(next,350)}}else{errs++;shake(b);b.classList.add('er');later(()=>b.classList.remove('er'),300);fb('✗','var(--err)');cnt(null,null,errs)}};
  let tt=0;every(()=>{const s=(performance.now()-t0)/1000;cnt(Math.floor(s));if(c.limit){bar(1-s/c.limit);if(s>=c.limit){stopAll();fin(true)}}},200);cnt(0,1,0);next()},
 // Запомни и повтори: клетки загораются, потом повтори. c.R раундов. o: {n клеток, cols, len(r), together, reverse}
 seq(done,c,o){let r=0,okR=0,errs=0,sq=[],pos=0,input=false,best=0;const n=o.n||9,cols=o.cols||3;
  $('stage').innerHTML=`<div class="gi kgi" id="kgi"></div><div class="kgr kseq" id="kg" style="grid-template-columns:repeat(${cols},1fr)">${'<button></button>'.repeat(n)}</div>`;
  const B=()=>$('kg').children;
  const round=()=>{if(r>=c.R){done({ok:okR,errs,N:c.R,best});return}r++;cnt(r,okR,errs);bar(1-(r-1)/c.R);const L=o.len(r,okR,c);sq=[];
   if(o.together)sq=shuffle([...Array(n).keys()]).slice(0,L);else for(let i=0;i<L;i++){let j;do{j=rnd(n)}while(j===sq[i-1]);sq.push(j)}
   input=false;pos=0;$('kgi').innerHTML='Смотри';[...B()].forEach(b=>b.className='');
   const show=c.show||600;
   if(o.together){later(()=>sq.forEach(j=>B()[j].classList.add('on')),300);later(()=>{[...B()].forEach(b=>b.className='');go()},300+(c.hold||2000))}
   else{sq.forEach((j,i)=>{later(()=>B()[j].classList.add('on'),400+i*show);later(()=>B()[j].classList.remove('on'),400+i*show+show*.7)});later(go,400+sq.length*show)}};
  const go=()=>{input=true;$('kgi').innerHTML=o.reverse?'Повтори <b>с конца</b>':'Повтори';if(o.reverse&&!o.together)sq.reverse()};
  $('kg').onclick=e=>{const b=e.target.closest('button');if(!b||!input)return;const i=[...B()].indexOf(b);
   const good=o.together?sq.includes(i)&&!b.classList.contains('dn'):i===sq[pos];
   if(good){pos++;b.classList.add('dn');SND.ok();if(pos>=sq.length){input=false;okR++;best=Math.max(best,sq.length);fb('✓','var(--ok)');cnt(null,okR);later(round,700)}}
   else{input=false;errs++;b.classList.add('er');fb('✗','var(--err)');sq.forEach(j=>B()[j].classList.add('hint'));cnt(null,null,errs);later(round,1100)}};
  later(round,300)},

 // Контрольный тест: 4 части по 30 секунд, сравнение с прошлыми тестами
 control(done,c,day){const res={},parts=[['Внимание','Таблица Шульте'],['Гибкость','Тест Струпа'],['Память','2-back'],['Скорость','Реакция']];let pi=0;
  const intro=(cb)=>{$('ctrl').innerHTML='';$('stage').innerHTML=`<div class="gi">Часть ${pi+1} из 4</div><div class="donemsg u pop" style="font-size:2.6rem">${parts[pi][1]}</div><div class="gh">${parts[pi][0]} · 30 секунд</div>`;later(cb,1800)};
  const P=[
   cb=>{let k=1;const N=25;KIT.grid(r=>cb(r.ok),{R:1,limit:30},{gen(){const v=shuffle([...Array(N)].map((_,i)=>i+1));return{cols:5,cells:v,t:[...Array(N)].map((_,i)=>v.indexOf(i+1)),ordered:true,gi:n=>`Нажми <b>${n+1}</b>`}}})},
   cb=>{const C=COL.slice(0,4);KIT.quiz(r=>cb(r.ok),{T:30},{gen(){const ink=rnd(4);let w;do{w=rnd(4)}while(w==ink);return{s:`<span class="w" style="color:${C[ink].c}">${C[w].n}</span>`,o:C.map(x=>x.n),a:ink,cols:2}}})},
   cb=>{const L='БВГДКЛМНПРСТ',h=[];KIT.stream(r=>cb(Math.round(100*r.ok/r.N)),{N:15,dur:1700,gap:300},{btn:'Совпало',gen(k){const x=h.length>=2&&Math.random()<.35?h[h.length-2]:L[rnd(L.length)];h.push(x);return{s:`<span class="w" style="font-size:4rem">${x}</span>`,go:h.length>2&&x===h[h.length-3]}},missTxt:'✗ было совпадение',faTxt:'✗ не совпало'})},
   cb=>{KIT.stream(r=>cb(Math.round(r.rt||0)),{N:12,dur:900,gap:()=>500+rnd(900)},{gen(){return{s:'<span class="dot" style="width:140px;height:140px;background:#22c55e"></span>',go:true}}})}];
  const keys=['sh','st','nb','rt'],unit=['чисел','верных','%','мс'];
  const run=()=>{if(pi>=4){fin();return}intro(()=>P[pi](v=>{res[keys[pi]]=v;stopAll();pi++;later(run,700)}))};
  const fin=()=>{const all=ls.get('dema-ctrl',{});const prev=Object.keys(all).filter(d=>+d<day).sort((a,b)=>a-b);const base=prev.length?all[prev[0]]:null;all[day]=res;ls.set('dema-ctrl',all);
   const row=(i)=>{const k=keys[i],v=res[k],b=base?base[k]:null;let d='';if(b!=null&&b>0){const imp=k=='rt'?Math.round((b-v)/b*100):Math.round((v-b)/b*100);d=imp>0?`<span style="color:var(--ok)">+${imp}%</span>`:'<span style="color:var(--muted)">без изменений</span>'}
    return `<div class="kcr"><span>${parts[i][0]}<small>${parts[i][1]}</small></span><b>${v}<small> ${unit[i]}</small></b><em>${d}</em></div>`};
   $('ctrl').innerHTML='<button class="opt big wide" id="kd">Готово</button>';$('stage').innerHTML=`<div class="gi">${base?'Сравнение с днём '+prev[0]:'Твоя точка отсчёта'}</div><div class="kctl">${[0,1,2,3].map(row).join('')}</div>`;bar(0);
   $('kd').onclick=()=>done({ok:1,res,base})};
  run()},
 // Слежка за шарами
 track(done,c){let r=0,ok=0,errs=0;$('stage').innerHTML='<div class="gi" id="kgi"></div><div class="karena" id="ka"></div>';
  const round=()=>{if(r>=c.R){done({ok,errs,N:c.R});return}r++;cnt(r,ok,errs);bar(1-(r-1)/c.R);const A=$('ka'),W=A.clientWidth,Hh=A.clientHeight,R=17;
   const b=[...Array(c.n)].map((_,i)=>({x:R+Math.random()*(W-2*R),y:R+Math.random()*(Hh-2*R),a:Math.random()*6.28,t:i<c.t,d:c.decoy&&i>=c.t&&i<c.t*2}));
   A.innerHTML=b.map((o,i)=>`<i data-i="${i}" class="${o.t?'t':o.d?'d':''}"></i>`).join('');const E=[...A.children];const draw=()=>b.forEach((o,i)=>E[i].style.transform=`translate(${o.x-R}px,${o.y-R}px)`);draw();
   $('kgi').innerHTML=c.t>1?'Запомни оранжевые':'Запомни оранжевый';let pick=0,can=false;
   later(()=>{E.forEach(e=>e.classList.remove('t'));$('kgi').textContent='Следи…';const t0=performance.now();let last=t0;
    const iv=every(()=>{const now=performance.now(),dt=Math.min(40,now-last)/16;last=now;b.forEach(o=>{o.x+=Math.cos(o.a)*2.2*c.sp*dt;o.y+=Math.sin(o.a)*2.2*c.sp*dt;if(o.x<R||o.x>W-R){o.a=Math.PI-o.a;o.x=Math.max(R,Math.min(W-R,o.x))}if(o.y<R||o.y>Hh-R){o.a=-o.a;o.y=Math.max(R,Math.min(Hh-R,o.y))}if(Math.random()<.02)o.a+=Math.random()-.5});draw();
     if(now-t0>=c.sec*1000){clearInterval(iv);E.forEach(e=>e.classList.remove('d'));can=true;$('kgi').innerHTML=c.t>1?'Нажми оба оранжевых':'Где оранжевый?'}},16)},1500);
   A.onclick=e=>{const el=e.target.closest('i');if(!el||!can||el.classList.contains('ok'))return;const o=b[+el.dataset.i];if(o.t){el.classList.add('ok');pick++;if(pick==c.t){can=false;ok++;fb('✓','var(--ok)');cnt(null,ok);later(round,800)}}else{can=false;errs++;el.classList.add('er');E.forEach((x,i)=>b[i].t&&x.classList.add('t'));fb('✗','var(--err)');cnt(null,null,errs);later(round,1200)}}};
  later(round,300)},
 // Готовые результаты
 rOk(r,c,lbl){const g=c.goal-r.ok,mx=c.maxE??(c.T?Math.max(3,Math.round(c.goal*.25)):null),bad=mx!=null&&r.errs>mx;return{pass:r.ok>=c.goal&&!bad,gap:bad&&g<=0?`Ошибок ${r.errs} — можно не больше ${mx}`:`Не хватило ${g} ${plural(g,'правильного ответа','правильных ответов','правильных ответов')}`,num:r.ok,unit:'',lbl:lbl||'',score:r.ok,low:false,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal,'Цель уровня']]}},
 rErr(r,c){return{pass:r.errs<=c.maxE&&(c.minOk==null||r.ok>=c.minOk),gap:r.errs>c.maxE?`Ошибок ${r.errs} — нужно не больше ${c.maxE}`:`Верно ${r.ok} — нужно ${c.minOk}`,num:r.ok,unit:'',lbl:'',score:r.ok,low:false,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.maxE,'Ошибок можно']]}},
 rTime(r,c){const p=!r.to&&r.time<=c.goal&&r.errs<=(c.maxE??99);return{pass:p,gap:r.to?'Время вышло':r.time>c.goal?`Медленнее цели на ${(r.time-c.goal).toFixed(1).replace('.',',')} с`:`Ошибок ${r.errs} — нужно не больше ${c.maxE}`,num:String(r.time).replace('.',','),unit:'с',lbl:'',score:r.time,low:true,txt:'',sci:'',stats:[[r.errs,'Ошибки'],[c.goal+'с','Цель уровня']]}},
 // Превью: цикл из примеров
 pv(pv,gen,ms){const f=()=>{const q=gen();pv.innerHTML=`<span class="kpv"><span class="s">${q.s}</span>${q.o?`<span class="o" style="grid-template-columns:repeat(${Math.min(q.o.length,q.cols||4)},auto)">${q.o.map((x,i)=>`<span class="${i===q.a?'ok':''}">${x}</span>`).join('')}</span>`:''}</span>`};f();every(f,ms||1500)},
 pvGrid(pv,cells,cols,on){pv.innerHTML=`<span class="kpg" style="grid-template-columns:repeat(${cols},1fr)">${cells.map((x,i)=>`<span class="${on&&on.includes(i)?'ok':''}">${x}</span>`).join('')}</span>`}
};
const SKC={att:'Внимание',spd:'Скорость',mem:'Память',flx:'Гибкость'};

let EX=[];

const nm=e=>e.title.replace('<br>',' ')+(lv==2?' · уровень 2':'');
const tomorrow=()=>EX[(cur+1)%EX.length].title.replace('<br>',' ');

const PC=COL.map(c=>({n:c.n,c:{'#111111':'#fff','#CA8A04':'#facc15','#EF4444':'#ff6b5b','#3B82F6':'#6ea8ff','#22C55E':'#4ade80','#8B5CF6':'#b794ff'}[c.c]})).slice(0,4);
/* ===== Значки тренажёра (свои, не эмодзи) ===== */
const ICS=(()=>{const L=(d,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}${x}</svg>`,
 F=(d,r=0)=>`<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><g transform="rotate(${r} 12 12)">${d}</g></svg>`,
 FS=(d,r=0)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><g transform="rotate(${r} 12 12)">${d}</g></svg>`;
 const star5='<path d="M12 2.8l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.6l-5.7 3.3 1.4-6.3-4.8-4.3 6.4-.6z"/>';
 const I={
 heart:L('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>'),
 star:L(star5),
 drop:L('<path d="M12 3s6.5 7.2 6.5 11.4a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3 12 3z"/>'),
 moon:L('<path d="M19.5 14.8A8 8 0 1 1 9.2 4.5a6.4 6.4 0 0 0 10.3 10.3z"/>'),
 leaf:L('<path d="M5 19C5 10.5 10.5 5 20 4c0 9.5-5.5 15-15 15z"/><path d="M5 19l8.5-8.5"/>'),
 key:L('<circle cx="8" cy="15.5" r="4.2"/><path d="M11 12.5l8.5-8.5M16.5 7l2.5 2.5M14 9.5l2 2"/>'),
 umbrella:L('<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0"/>'),
 anchor:L('<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 11h8M4.5 13.5a7.5 7.5 0 0 0 15 0"/>'),
 bell:L('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 1.8H4.2z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
 house:L('<path d="M3.8 11L12 4l8.2 7v9.2H3.8z"/><path d="M10 20.2v-5.4h4v5.4"/>'),
 fish:L('<path d="M3 12c3-5 9.5-6 13.5-2L21 7v10l-4.5-3C12.5 18 6 17 3 12z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>'),
 cup:L('<path d="M4.5 9h11.5v5.5a5.75 5.75 0 0 1-11.5 0z"/><path d="M16 10.5h1.8a2.3 2.3 0 0 1 0 4.6H16M8 3.5v2.5M11.5 3.5v2.5"/>'),
 bulb:L('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.4c.9.9 1.1 1.8 1.1 2.6h5.8c0-.8.2-1.7 1.1-2.6A6 6 0 0 0 12 3z"/>'),
 flower:L('<circle cx="12" cy="12" r="2.3"/><circle cx="12" cy="6" r="3"/><circle cx="17.7" cy="10.1" r="3"/><circle cx="15.5" cy="16.9" r="3"/><circle cx="8.5" cy="16.9" r="3"/><circle cx="6.3" cy="10.1" r="3"/>'),
 eye:L('<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 bolt:L('<path d="M13.5 2.5L4.5 14h7l-1 7.5 9-11.5h-7z"/>'),
 apple:L('<path d="M12 7.5c-1.6-1.3-5.5-1.6-6.8 1.7-1.3 3.4.6 8.6 3.2 10.4 1.3.9 2.3.4 3.6.4s2.3.5 3.6-.4c2.6-1.8 4.5-7 3.2-10.4C17.5 5.9 13.6 6.2 12 7.5z"/><path d="M12 7.5c0-2 1-3.6 2.8-4.3"/>'),
 clock:L('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.8 2M5 4.5L3 6.5M19 4.5l2 2"/>'),
 phones:L('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.4"/><rect x="16.5" y="14" width="4" height="6" rx="1.4"/>'),
 book:L('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>'),
 pencil:L('<path d="M15.5 4.5l4 4L8 20H4v-4z"/><path d="M13 7l4 4"/>'),
 glasses:L('<circle cx="6.5" cy="14" r="3.6"/><circle cx="17.5" cy="14" r="3.6"/><path d="M10.1 13.5c1.2-.8 2.6-.8 3.8 0M2.9 14L4.5 7M21.1 14L19.5 7"/>'),
 ball:L('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 3.5v4M15.8 10.3l4.2-1.4M14.3 14.7l2.6 3.6M9.7 14.7l-2.6 3.6M8.2 10.3L4 8.9"/>'),
 car:L('<path d="M3.5 16.5v-4l2-5h13l2 5v4z"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>'),
 balloon:L('<path d="M12 15.5c3.3 0 6-3.1 6-6.5a6 6 0 0 0-12 0c0 3.4 2.7 6.5 6 6.5z"/><path d="M12 15.5l-1 1.5h2zM12 17c0 2 -2 2.3-2 4"/>'),
 cactus:L('<path d="M10 21V5.5a2 2 0 0 1 4 0V21M10 14H7.5A2.5 2.5 0 0 1 5 11.5V9M14 12h2.5A2.5 2.5 0 0 0 19 9.5V7M7 21h10"/>'),
 dice:L('<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>'),
 lock:L('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'),
 gift:L('<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v8h14v-8M12 8.5v12M12 8.5C10.5 4.5 6.5 4.5 7.5 7.5c.4 1 2.5 1 4.5 1zM12 8.5c1.5-4 5.5-4 4.5-1-.4 1-2.5 1-4.5 1z"/>'),
 send:L('<path d="M21 3.5L3 10.8l6.5 2.4M21 3.5l-4.3 17-7.2-7.1M21 3.5L9.5 13.2v5.8l3.2-3.3"/>'),
 cal:L('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3"/>'),
 palette:L('<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.3 0 1.9-.9 1.6-2-.4-1.4.4-2.6 1.9-2.6h1.6a3.4 3.4 0 0 0 3.4-3.4C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11.5" r="1.1" fill="currentColor"/><circle cx="10.5" cy="7.7" r="1.1" fill="currentColor"/><circle cx="15" cy="8" r="1.1" fill="currentColor"/>'),
 };
 // похожие группы для усложнённой версии
 const tri='<path d="M12 4l8 14H4z"/>',half='<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 4a8 8 0 0 1 0 16z"/>';
 [0,90,180,270].forEach((r,i)=>{I['tri'+i]=F(tri,r);I['half'+i]=F(half,r)});
 I.st5f=F(star5);I.st5o=FS(star5);I.st4f=F('<path d="M12 2.5l2.6 6.9 6.9 2.6-6.9 2.6L12 21.5l-2.6-6.9L2.5 12l6.9-2.6z"/>');I.st6f=F('<path d="M12 2.5l2.4 4.3h4.9l-2.5 4.2 2.5 4.2h-4.9L12 19.5l-2.4-4.3H4.7l2.5-4.2-2.5-4.2h4.9z"/>');
 const dm='<path d="M12 3l9 9-9 9-9-9z"/>';
 I.dmf=F(dm);I.dmo=FS(dm);I.dmd=FS(dm+'<circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>');I.dmi=FS(dm+'<path d="M12 8l4 4-4 4-4-4z" fill="currentColor" stroke="none"/>');
 const ray=(n,l)=>Array.from({length:n},(_,k)=>{const a=k*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a);return `<path d="M${(12+c*6.8).toFixed(2)} ${(12+s*6.8).toFixed(2)}L${(12+c*(6.8+l)).toFixed(2)} ${(12+s*(6.8+l)).toFixed(2)}"/>`}).join('');
 I.sun8=L('<circle cx="12" cy="12" r="4"/>',ray(8,3.2));I.sun4=L('<circle cx="12" cy="12" r="4"/>',ray(4,3.6));I.sun8f=L('<circle cx="12" cy="12" r="4" fill="currentColor"/>',ray(8,3.2));I.sun12=L('<circle cx="12" cy="12" r="4"/>',ray(12,2.2));
 const hr='<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>';
 I.hrf=F(hr);I.hro=FS(hr);I.hrd=FS(hr+'<circle cx="12" cy="12.3" r="2.2" fill="currentColor" stroke="none"/>');I.hrh=FS(hr+'<path d="M12 7.3V20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3z" fill="currentColor" stroke="none"/>');
 return I})();
const IC=k=>`<span class="ic">${ICS[k]||''}</span>`;window.DEMA_IC=IC;window.DEMA_ICS=ICS;

/* ===== Пробный доступ: упражнения на 30% короче ===== */
const TRL={
 schulte:{task:'<b>Нажимай</b> числа от&nbsp;1 до&nbsp;16 по&nbsp;порядку. Цель&nbsp;— 22&nbsp;секунды.',1:{n:4,goal:22,limit:22,gt:'уложиться в 22 секунды'},2:{n:5,goal:35,limit:35,gt:'уложиться в 35 секунд',d:'Таблица 5×5, цель — 35 секунд.'}},
 catch:{1:{N:21,goal:17,gt:'17 кругов из 21'},2:{N:21,goal:15,gt:'15 кругов из 21',d:'Круг виден меньше секунды, а иногда вместо него выскакивает квадрат-ловушка — его не трогай. Цель — 15 кругов из 21.'}},
 rotate:{1:{N:14,goal:11,gt:'11 верных из 14'},2:{N:14,goal:11,gt:'11 верных из 14',d:'Повороты до 180°, а фигуры сложнее и крупнее. Цель — 11 верных из 14.'}},
 whatsnew:{1:{R:7,goal:6,gt:'6 верных из 7'},2:{R:7,goal:6,gt:'6 верных из 7',d:'Слов уже 12, а времени на запоминание чуть больше. Цель — 6 верных из 7.'}},
 streams:{1:{T:63},2:{T:63,sw:14,d:'Каждые 14 секунд поток меняется: то левый, то правый. Следи за подсказкой сверху.'}},
 same:{1:{T:42,goal:21,gt:'21 правильный за 42 секунды'},2:{T:42,goal:20,gt:'20 правильных за 42 секунды',d:'Значки похожи друг на друга — смотри на детали. Цель — 20 правильных за 42 секунды.'}},
 traffic:{1:{N:28,maxE:3,gt:'не больше 3 ошибок из 28'},2:{N:28,maxE:3,gt:'не больше 3 ошибок из 28',d:'Сигналы быстрее, а ещё появляется мигающий зелёный — на него не жми.'}}};
const CF=(e,l)=>{let c=CFG.mode=='trial'&&TRL[e.id]&&TRL[e.id][l]?Object.assign({},e.L[l],TRL[e.id][l]):e.L[l];if(c&&c.limit&&c.goal&&c.goal<c.limit)c=Object.assign({},c,{limit:c.goal});return c};
const TASK=e=>CFG.mode=='trial'&&TRL[e.id]&&TRL[e.id].task||e.task;

/* ===== Без приближения экрана при двойном нажатии ===== */
(function(){try{let m=document.querySelector('meta[name="viewport"]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m)}
 m.content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
 ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 let last=0;document.addEventListener('touchend',e=>{const n=Date.now();const tg=e.target;if(n-last<350&&tg&&tg.closest&&tg.closest('#app,.pzd')&&e.changedTouches&&e.changedTouches.length==1){e.preventDefault();const tc=e.changedTouches[0];tg.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:tc.clientX,clientY:tc.clientY,view:window}))}last=n},{passive:false});
}catch(_){}})();

/* ===== Перенос прогресса (Telegram → Safari/Chrome → экран телефона) ===== */
const MV={pack(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^dema/.test(k))o[k]=localStorage.getItem(k)}}catch(_){}o._t=Date.now();
  return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
 load(){const m=location.hash.match(/(?:^#|&)dm=([\w-]+)/);if(!m)return;try{const o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));
  const was=+(localStorage.getItem('dema-mv-t')||0);if(o._t>was){Object.keys(o).forEach(k=>{if(/^dema/.test(k))localStorage.setItem(k,o[k])});localStorage.setItem('dema-mv-t',String(o._t))}}catch(_){}
  try{history.replaceState(history.state,'',location.pathname+location.search.replace(/[?&]install=1/,'').replace(/^&/,'?'))}catch(_){}}};
MV.load();

/* ===== Установка на телефон (как в нейрочеллендже) ===== */
const INS=(()=>{const ICON='https://humanpotential.github.io/trener/icon.png',NAME='Тренажёр',FULL='Тренажёр мозга',D=document,HD=D.head,PAGE=location.origin+location.pathname;
 const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
 const inApp=ios?!(/Version\/[\d.]+ (Mobile\/\w+ )?Safari\/60\d/.test(ua)&&!/Telegram/i.test(ua)&&!window.TelegramWebviewProxy):android&&(/; wv\)/.test(ua)||/Telegram/i.test(ua)||!!window.TelegramWebviewProxy);
 const sa=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;let ask=null;
 const meta=(n,c)=>{let m=HD.querySelector('meta[name="'+n+'"]');if(!m){m=D.createElement('meta');m.name=n;HD.appendChild(m)}m.content=c};
 const link=(r,h,z)=>{const l=D.createElement('link');l.rel=r;if(z)l.setAttribute('sizes',z);l.href=h;HD.appendChild(l)};
 meta('apple-mobile-web-app-capable','yes');meta('mobile-web-app-capable','yes');meta('apple-mobile-web-app-title',NAME);meta('application-name',NAME);meta('apple-mobile-web-app-status-bar-style','default');
 HD.querySelectorAll('link[rel="apple-touch-icon"],link[rel="manifest"]').forEach(l=>l.remove());link('apple-touch-icon',ICON,'180x180');
 const manifest=()=>{HD.querySelectorAll('link[rel="manifest"]').forEach(l=>l.remove());link('manifest','data:application/manifest+json;charset=utf-8,'+encodeURIComponent(JSON.stringify({name:FULL,short_name:NAME,lang:'ru',id:PAGE,start_url:PAGE+'#dm='+MV.pack(),scope:location.origin+'/',display:'standalone',background_color:'#3b1810',theme_color:'#3b1810',icons:[{src:ICON,sizes:'512x512',type:'image/png'}]})))};
 manifest();
 const mark=()=>{try{history.replaceState(history.state,'',location.pathname+'#dm='+MV.pack())}catch(_){}manifest()};
 const far=()=>PAGE+'?install=1#dm='+MV.pack();
 const out=()=>ios?far().replace(/^https:/,'x-safari-https:'):'intent://'+far().replace(/^https:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(far())+';end';
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>{try{localStorage.setItem('dema-inst','1')}catch(_){}btn()});
 const SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 6.5 12 2.8l4 3.7M8 10H6v11h12V10h-2"/></svg>',
  PL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
  DT='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
 function open(){TRK('tm_install');if(ask){ask.prompt();ask=null;return}
  let b;if(inApp){b=`<div class="ofsub">Поставить тренажёр на&nbsp;экран можно только из&nbsp;${ios?'Safari':'Chrome'}. Прогресс перейдёт вместе с&nbsp;тобой.</div><button class="pzb" data-go="out" style="margin-top:18px">Открыть в&nbsp;${ios?'Safari':'Chrome'}</button><div class="ofsub" style="margin-top:12px;font-size:12.5px">Не открылось? Нажми «•••» вверху и&nbsp;выбери «Открыть в&nbsp;браузере».</div>`}
  else{mark();b=ios?`<ol class="insl"><li><b>1</b><span>Нажми «Поделиться» <i>${SH}</i><small>Не видно кнопки&nbsp;— сначала нажми «•••».</small></span></li><li><b>2</b><span>Выбери «На&nbsp;экран „Домой“» <i>${PL}</i><small>Нет в&nbsp;списке&nbsp;— нажми «Показать больше».</small></span></li></ol>`
   :`<ol class="insl"><li><b>1</b><span>Нажми три точки <i>${DT}</i> вверху браузера</span></li><li><b>2</b><span>Выбери «Добавить на&nbsp;главный экран»</span></li></ol>`}
  sheet(`<img class="insi" src="${ICON}" alt=""><div class="oft">${inApp?'Открой в&nbsp;браузере':'Осталось два нажатия'}</div>${b}`,a=>{if(a=='out')location.href=out()})}
 function btn(){const h=D.querySelector('.hd');if(!h||1)return;let x=D.getElementById('inst');
  const need=(ios||android)&&!sa()&&!(()=>{try{return localStorage.getItem('dema-inst')}catch(_){return 0}})();
  if(!need){if(x)x.remove();return}if(x)return;x=D.createElement('button');x.id='inst';x.type='button';x.innerHTML=`<img src="${ICON}" alt="">Установить`;x.onclick=open;h.insertBefore(x,h.firstChild)}
 return{btn,open,want:/[?&]install=1/.test(location.search)}})();

/* ===== Напоминание: первые 3 пройденных упражнения ===== */
const TG_BOT=''; // включить Telegram: вписать 'ihptrainerbot', когда в боте будет рассылка // имя Telegram-бота для напоминаний, без @
const REM={get BOT(){return (typeof CFG!='undefined'&&CFG.tgBot)||TG_BOT},
 ok(){if(CFG.mode=='trial')return false;const r=ls.get('dema-rem',{n:0,done:0});return !r.done&&r.n<3},
 tick(){const r=ls.get('dema-rem',{n:0,done:0});r.n++;ls.set('dema-rem',r)},
 done(){const r=ls.get('dema-rem',{n:0,done:0});r.done=1;ls.set('dema-rem',r)},
 dt(d,h,m){const p=x=>String(x).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'T'+p(h)+p(m)+'00'},
 ics(){const d=new Date();d.setDate(d.getDate()+1);const url=location.origin+location.pathname;
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//humanpotential//trener//RU','BEGIN:VEVENT','UID:trener-'+Date.now()+'@humanpotential.pro','DTSTAMP:'+this.dt(new Date(),0,0)+'Z',
   'DTSTART:'+this.dt(d,10,0),'DTEND:'+this.dt(d,10,5),'RRULE:FREQ=DAILY;COUNT=90','SUMMARY:Тренажёр мозга · 2 минуты','DESCRIPTION:Новое упражнение уже открыто: '+url,'URL:'+url,
   'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Тренажёр мозга','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')},
 gcal(){const d=new Date();d.setDate(d.getDate()+1);const url=location.origin+location.pathname,tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(_){return ''}})();
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Тренажёр мозга · 2 минуты')+'&dates='+this.dt(d,10,0)+'/'+this.dt(d,10,5)+'&recur='+encodeURIComponent('RRULE:FREQ=DAILY;COUNT=90')+'&details='+encodeURIComponent('Новое упражнение уже открыто: '+url)+(tz?'&ctz='+encodeURIComponent(tz):'')},
 show(){const self=this;const d=sheet(`<div class="ofk">Каждый день в&nbsp;10:00</div><div class="oft">Напомнить про&nbsp;тренажёр?</div><div class="ofsub">Новое упражнение открывается утром. Выбери, где получать напоминание.</div>
  ${self.BOT?`<div class="remb"><button class="pzb" data-go="tg"><span class="ic">${ICS.send}</span>В&nbsp;Telegram</button><button class="pzb" data-go="cal"><span class="ic">${ICS.cal}</span>В&nbsp;календарь</button></div>`:`<div class="remb"><button class="pzb" data-go="ics">iPhone / Android</button><button class="pzb alt" data-go="g">Google Календарь</button></div>`}
  <button class="remn" data-go="no">Не сейчас</button>`,a=>{
   if(a=='tg'){self.done();window.open('https://t.me/'+self.BOT+'?start=trener','_blank')}
   if(a=='cal'){self.done();d.querySelector('.remb').outerHTML=`<div class="remb"><button class="pzb" data-go="ics">iPhone / Android</button><button class="pzb alt" data-go="g">Google Календарь</button></div>`;return 'keep'}
   if(a=='ics'){location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(self.ics())}
   if(a=='g'){window.open(self.gcal(),'_blank')}
   if(a=='no'){}
   d.classList.remove('on');setTimeout(()=>d.remove(),400)})}};
function fitPv(){const pv=$('pv');if(!pv)return;const go=()=>{const c=pv.firstElementChild;if(!c)return;pv.style.position='relative';c.style.position=c.style.left=c.style.top=c.style.transform='';const H=pv.clientHeight-12,W=pv.clientWidth-12,h=c.offsetHeight,w=c.offsetWidth;const k=Math.min(1,H/(h||1),W/(w||1));if(k<1){c.style.position='absolute';c.style.left='50%';c.style.top='50%';c.style.transformOrigin='center';c.style.transform='translate(-50%,-50%) scale('+k.toFixed(3)+')'}};go();setTimeout(go,80);setTimeout(go,600)}
addEventListener('resize',()=>fitPv());
function preview(id){const pv=$('pv');const e=EX.find(x=>x.id==id);if(e&&e.pv)e.pv(pv)}
const about=e=>`<details class="ab"><summary class="abh u">Что развивает</summary><p>${e.desc}</p><ul>${e.skills.map(s=>`<li>${s}</li>`).join('')}</ul></details><details class="ab"><summary class="abh u">Зачем это нужно</summary><p>${e.why}</p></details>`;

function dotsHTML(id){let on=[];if(CFG.mode=='trial'){const t=ls.get('dema-trial',{});on=TRIAL.map(x=>t[x]!=null?'on':x==id?'cur':'')}else{const n=ls.get('dema-days',[]).length;const k=n?(n-1)%7+1:0;on=[...Array(7)].map((_,j)=>j<k?'on':'')}return on.map(c=>`<i class="${c}"></i>`).join('')}
function intro(i){stopAll();cur=i;const e=EX[i];document.body.dataset.ex=e.id;document.body.dataset.sk=e.sk||'';
 $('intro').innerHTML=`<div class="eyebrow u daytag"><span>${CFG.mode!='trial'&&e.day?`День ${e.day} · Уровень ${lvlOf(e.day)}`:CFG.mode=='trial'?`Пробный доступ · ${TRIAL.includes(e.id)?TRIAL.indexOf(e.id)+1:1} из&nbsp;7`:'Упражнение дня · '+dateStr}</span>${CFG.mode!='trial'?'<button class="maplink" id="b-map">Все 90 дней</button>':''}</div><div class="ititle u${(e.title.split(/<br>|\s/).some(w=>w.replace(/&nbsp;/g,'').length>10)||e.title.replace(/<br>|&nbsp;/g,' ').length>16)?' lt':''}">${e.title}</div><div class="itask">${TASK(e)}</div>${CFG.mode=='trial'?`<button class="tl7" data-tl="1"><span class="tl7g"><i></i><i></i><i></i><i></i></span>Все 7 упражнений<b>→</b></button>`:''}`;
 $('dots').innerHTML=dotsHTML(e.id);preview(e.id);fitPv();
 
 $('about1').innerHTML=about(e);if($('b-map'))$('b-map').onclick=showMap;
 const el=$('intro');el.classList.remove('rise');void el.offsetWidth;el.classList.add('rise');show('s-intro');if(CFG.mode=='trial')setTimeout(()=>{if(cur==i&&$('s-intro').classList.contains('active'))whyPop(e)},550)}

function play(l){ac();SND.start();stopAll();lv=l||1;const e=EX[cur];e.labels.forEach((t,i)=>$('l'+i).textContent=t);fb('');bar(1);$('ctrl').innerHTML='';$('ctrl').onclick=null;$('gname').textContent=nm(e);show('s-game');
 e.run(r=>{stopAll();$('stage').innerHTML=r.timeout?'<div class="donemsg u pop">Время вышло</div>':'<div class="donemsg u pop">Готово</div><div class="gh">Считаем результат…</div>';$('ctrl').innerHTML='';fb('');bar(0);later(()=>finish(r),1200)},CF(e,lv))}

function reveal(){const el=$('res');el.classList.remove('rise');void el.offsetWidth;el.classList.add('rise');show('s-res');if(REM.ok()){REM.tick();setTimeout(()=>{if($('s-res').classList.contains('active')&&!document.querySelector('.pzd'))REM.show()},1700)}}
let AC,MUTE=(()=>{try{return localStorage.getItem('dema-mute')==='1'}catch(e){return false}})();const ac=()=>{if(MUTE)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};

/* ===== Звуки ===== */
function tn(f,d,o={}){const a=ac();if(!a)return;const t=a.currentTime+(o.at||0)+.01,os=a.createOscillator(),g=a.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);const v=o.v||.12;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g).connect(a.destination);os.start(t);os.stop(t+d+.02)}
function nz(d,o={}){const a=ac();if(!a)return;const t=a.currentTime+(o.at||0)+.01,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const src=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();src.buffer=b;fl.type=o.ft||'bandpass';fl.frequency.setValueAtTime(o.f||800,t);if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,t+d);fl.Q.value=o.q||1.2;const v=o.v||.15;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(fl).connect(g).connect(a.destination);src.start(t);src.stop(t+d+.02)}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
let SIL=null;const unA=()=>{if(MUTE)return;const a=ac();if(!a)return;try{if(a.state!=='running')a.resume();const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(e){}
 if(!navigator.audioSession&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document){try{if(!SIL){SIL=new Audio('data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAPAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA');SIL.loop=true;SIL.setAttribute('playsinline','');SIL.setAttribute('x-webkit-airplay','deny')}if(SIL.paused)SIL.play().catch(()=>{})}catch(e){}}};
['pointerdown','touchend','click','keydown'].forEach(v=>document.addEventListener(v,unA,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(SIL)SIL.pause()}else if(AC&&AC.state!=='running'){try{AC.resume()}catch(e){}}});
const vib=p=>{try{if(!MUTE&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
/* ===== Статистика: события в счётчики сайта (GA4 / Метрика / Tilda) ===== */
const TRK=(n,once=true)=>{try{if(once){const d=ls.get('dema-trk',{});if(d[n])return;d[n]=1;ls.set('dema-trk',d)}const W=window;let sent=0;
 if(typeof W.gtag=='function'){W.gtag('event',n,{event_category:'trener',mode:(typeof CFG!='undefined'?CFG.mode:'')});sent=1}
 if(typeof W.ym=='function'){const ids=new Set();try{const c=W.Ya&&W.Ya._metrika&&W.Ya._metrika.counters;if(c)Object.keys(c).forEach(k=>ids.add(+k.split(':')[0]))}catch(e){}Object.keys(W).forEach(k=>{const m=k.match(/^yaCounter(\d+)$/);if(m)ids.add(+m[1])});ids.forEach(id=>{try{W.ym(id,'reachGoal',n)}catch(e){}});if(ids.size)sent=1}
 if(!sent&&W.Tilda&&typeof W.Tilda.sendEventToStatistics=='function'){W.Tilda.sendEventToStatistics('/tilda/trener/'+n,n);sent=1}
 if(W.dataLayer&&Array.isArray(W.dataLayer))W.dataLayer.push({event:'trener',trener_event:n});
 if(!sent){const q=ls.get('dema-trkq',[]);q.push(n);ls.set('dema-trkq',q.slice(-30))}}catch(e){}};
const TRKQ=()=>{const q=ls.get('dema-trkq',[]);if(!q.length)return;if(typeof window.gtag!='function'&&typeof window.ym!='function'&&!(window.Tilda&&window.Tilda.sendEventToStatistics))return;ls.set('dema-trkq',[]);q.forEach(n=>TRK(n,false))};
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href*="buy.stripe.com"]');if(a){const h=a.href;TRK('tm_buy_'+(typeof CFG!='undefined'&&h==CFG.payForever?'forever':typeof CFG!='undefined'&&h==CFG.payMonthly?'month':'other'))}},true);
const SND={
 start(){nz(.35,{f:300,to:2400,v:.12,q:.8})},
 ok(){tn(880,.12,{to:1320,v:.09})},
 err(){tn(150,.18,{type:'triangle',to:110,v:.22});vib(30)},
 tick(){tn(1500,.04,{type:'square',v:.035})},
 goal(){[660,880,1320].forEach((f,i)=>tn(f,.5,{at:i*.09,v:.09}));vib([40,40,40])},
 award(){[1568,2093,2637,3136].forEach((f,i)=>tn(f,.6,{at:i*.07,v:.06}));nz(.8,{f:6000,v:.05,q:.5,at:.05});vib([60,40,120])},
 pay(){[262,330,392,523].forEach(f=>tn(f,1.2,{type:'triangle',v:.07}))},
 fanfare(){[[392,0],[523,.15],[659,.3],[784,.45],[1047,.7]].forEach(([f,a])=>{tn(f,.5,{type:'sawtooth',at:a,v:.035});tn(f,.5,{at:a,v:.06})})},
 gift(){nz(.12,{f:2000,v:.18,q:.6});[1047,1319,1568].forEach((f,i)=>tn(f,.7,{at:.12+i*.08,v:.07}))}};
function setMute(m){MUTE=m;try{localStorage.setItem('dema-mute',m?'1':'0')}catch(e){}document.querySelectorAll('.snd').forEach(b=>{b.innerHTML=m?SPK0:SPK1;b.setAttribute('aria-label',m?'Включить звук':'Выключить звук')})}
const SPK1='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const SPK0='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';

function applause(){const a=ac();if(!a)return;const t0=a.currentTime+.05,n=Math.floor(a.sampleRate*.06),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);
 for(let i=0;i<90;i++){const t=Math.random()*2.6,src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=buf;f.type='bandpass';f.frequency.value=900+Math.random()*1800;f.Q.value=.9;g.gain.value=.4*Math.max(.1,1-t/2.8)*(.5+Math.random()*.5);src.connect(f);f.connect(g);g.connect(a.destination);src.start(t0+t)}
 [523,659,784,1047].forEach((fr,i)=>{const o=a.createOscillator(),g=a.createGain(),t=t0+i*.09;o.type='triangle';o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.55)})}
function sad(){const a=ac();if(!a)return;let t=a.currentTime+.05;[[392,.28],[370,.28],[349,.28],[311,.8]].forEach(([fr,du],i)=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,t);if(i==3){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=6;lg.gain.value=7;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+du)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.03);g.gain.setValueAtTime(.16,t+du*.7);g.gain.exponentialRampToValueAtTime(.001,t+du);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+du+.02);t+=du})}
function celebrate(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=document.createElement('canvas');cv.id='fx';document.body.appendChild(cv);const x=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);let W,H;const rs=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();
 const C=['#E8642C','#f2a040','#e2482f','#3b1810','#ffd166','#6ea8ff','#4ade80','#ffffff'],R=(a,b)=>a+Math.random()*(b-a),pk=()=>C[Math.random()*C.length|0];
 const conf=[...Array(130)].map(()=>({x:R(0,W),y:R(-H*.6,-10),vx:R(-1.2,1.2),vy:R(2,4.5),r:R(0,6.3),vr:R(-.2,.2),w:R(6,10),h:R(3,6),c:pk()}));
 const serp=[...Array(14)].map(()=>({x:R(0,W),y:R(-H*.5,-20),vy:R(2.2,3.6),ph:R(0,6),amp:R(10,22),c:pk(),tr:[]}));
 const sparks=[];const boom=(bx,by)=>{const c=pk();for(let i=0;i<48;i++){const a=i/48*6.283,v=R(2,5.5);sparks.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}};
 [[0,.3,.28],[450,.72,.2],[900,.5,.35],[1400,.25,.22]].forEach(([d,fx,fy])=>setTimeout(()=>boom(W*fx,H*fy),d));
 const t0=performance.now();(function fr(now){const t=now-t0;x.clearRect(0,0,W,H);const fade=t>3200?Math.max(0,1-(t-3200)/800):1;x.globalAlpha=fade;
  for(const p of conf){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2)));x.restore()}
  for(const s of serp){s.y+=s.vy;s.ph+=.12;s.tr.push([s.x+Math.sin(s.ph)*s.amp,s.y]);if(s.tr.length>26)s.tr.shift();x.strokeStyle=s.c;x.lineWidth=3;x.lineCap='round';x.beginPath();s.tr.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}
  for(const p of sparks){if(p.l<=0)continue;p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.vx*=.985;p.l-=.016;x.globalAlpha=fade*Math.max(0,p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.2,0,6.283);x.fill()}
  x.globalAlpha=1;if(t<4000)requestAnimationFrame(fr);else cv.remove()})(t0)}
function deny(){const el=$('res').querySelector('.rtop');if(el){el.classList.remove('deny');void el.offsetWidth;el.classList.add('deny')}try{navigator.vibrate&&navigator.vibrate([90,60,90,60,160])}catch(e){}sad()}
const ARW='<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function acts(main,next){if(CFG.mode=='trial')next=true;const only=!main&&!next;return (only?`<button class="btn out" id="b-rep">↻ Повторить</button>`:`<button class="rep" id="b-rep">↻ Повторить</button>`)+(main?`<button class="btn" id="b-main">${main} <i>→</i></button>`:'')+(next?(()=>{const n=nextIdx(),ne=EX[n>=0?n:(cur+1)%EX.length],th=CFG.mode=='trial'&&window.__tth&&window.__tth[ne.id];return `<button class="nextc" id="b-next">${th?`<span class="tlv nxv"><span class="pv tpv">${th}</span></span>`:''}<span><small>Следующее упражнение</small><strong>${ne.title.replace('<br>',' ')}</strong></span><i>${ARW}</i></button>`})():'')}
function wire(rep,main){$('b-rep').onclick=rep;if($('b-main'))$('b-main').onclick=main;if($('b-next'))$('b-next').onclick=()=>{const n=nextIdx();if(n>=0)intro(n);else showMap()};}

function finish(raw){if(raw&&raw.timeout)TRK('tm_fail_'+EX[cur].id);const e=EX[cur],c=CF(e,lv),s=st(e.id);
 if(raw.timeout){
  $('res').innerHTML=`<div class="rmain"><div class="rtop"><div class="rl u">${nm(e)}</div><div class="rn u"><em>${raw.found}</em><small> из ${raw.N}</small></div><div class="rlbl">чисел найдено за ${c.limit} ${plural(c.limit,'секунду','секунды','секунд')}</div><div class="rt">Время вышло — попытка не засчитана.</div></div>`+acts()+'</div>';
  wire(()=>play(lv));reveal();setTimeout(deny,350);if(CFG.mode=='trial')trialLog(e,trialPct(e,null,c,raw));return}
 const r=e.result(raw,c),key=e.id+(lv==2?'-2':'');if(!raw.to)logTry(key,r.score,r.low);const trialDone=trialLog(e,trialPct(e,r,c));
 const prev=best[key],isBest=!raw.to&&(prev==null||(r.low?r.score<prev:r.score>prev));if(isBest){best[key]=r.score;ls.set('dema-best',best)}
 if((lv==2||e.one)&&r.pass){s.d2=1;saveDay()}
 const lvAw=r.pass?progDone(e,lv==2):false;
 const sec=r.stats.find(x=>x[1]=='Ошибки')||r.stats[1];
 $('res').innerHTML=`<div class="rmain"><div class="rtop"><div class="rl u">Цель: ${c.gt}</div><div class="rn u"><em>${r.num}</em><small>${r.unit}</small></div>${r.lbl?`<div class="rlbl">${r.lbl}</div>`:''}<div class="rt${r.pass?' ok':''}">${r.pass?'✓ Цель выполнена':r.gap+'.'}</div></div>`
 +((lv==2||e.one)&&r.pass?`<div class="praise"><b>Ты молодец!</b><span>${e.one?'Тест пройден.':'Оба уровня пройдены.'}</span></div>`:'')
 +acts(lv==1&&!e.one&&r.pass?'Усложнённая версия':'',(lv==2||e.one)&&r.pass)
 +(CFG.mode=='trial'?'<button class="maplink" data-tl="1" style="display:block;margin:12px auto 0">Все 7 упражнений</button>':'')+((lv==2||e.one)&&r.pass||CFG.mode=='trial'?'':`<div class="hint" style="margin-top:10px">Следующее упражнение откроется завтра автоматически или после усложнённой версии.</div>`)
 +`</div><div class="rstats"><div class="rs"><div class="rv">${best[key]}${r.unit}</div><div class="rsl">${isBest&&r.pass?'Новый рекорд!':'Твой рекорд'}</div></div><div class="rs"><div class="rv">${sec[0]}</div><div class="rsl">${sec[1]}</div></div></div>`;
 wire(()=>play(lv),()=>play(2));reveal();
 if((lv==2||e.one)&&r.pass)setTimeout(()=>{celebrate();applause()},250);else if(!r.pass)setTimeout(deny,350);else setTimeout(()=>SND.goal(),200);
 if(trialDone)return;
 if(r.pass&&isBest&&prev!=null){const imp=Math.round(Math.abs(prev-r.score)/Math.max(prev,1)*100);setTimeout(()=>showAward('record',imp>=1?`${r.low?'Быстрее':'Лучше'} прошлого рекорда<br>на <b>${imp}%</b>`:'Ты обошёл<br>свой <b>лучший</b> результат',{n:String(r.num).replace('.',','),w:({'с':'секунд','%':'процентов'})[(r.unit||'').trim()]||'верных'}),2600)}
 else if(r.pass&&!lvAw)checkAwards()}



/* ===== Пробный доступ → «Твой мозг сегодня» → оплата ===== */
const CFG={mode:'trial',levels:[1],payForever:'https://buy.stripe.com/cNifZhg6bcKz35O6HG18c01',payMonthly:'https://buy.stripe.com/3cI3cvbPV9yn5dWaXW18c00',podcast:'https://humanpotential.pro/podcastvip',payUpgrade:'https://buy.stripe.com/fZu14n4nt8ujcGo9TS18c02',pay30:'https://buy.stripe.com/7sYeVd9HNdOD6i01nm18c03',pay25:'https://buy.stripe.com/5kQdR98DJ5i7gWEgig18c04',payGift:'https://humanpotential.pro/tm',total:90};const H={$,COL,PC,SND,avg,bar,cnt,countdown,every,fb,later,level,plural,pop,rnd,shake,shuffle,stopAll,st,ls,saveDay,KIT};
const TRIAL=['schulte','catch','rotate','whatsnew','streams','same','traffic'];
const DIRS=[['Внимание','внимание',['schulte','streams']],['Скорость','скорость',['catch','same']],['Память','память',['whatsnew']],['Гибкость','гибкость',['rotate','traffic']]];
function trialPct(e,r,c,raw){if(raw&&raw.timeout)return Math.round(100*(raw.found||0)/(raw.N||25)*.6);
 if(c.maxE!=null)return Math.max(0,Math.min(100,Math.round(100*(c.N-r.stats[0][0])/(c.N-c.maxE))));
 const g=c.goal;if(!g||!r.score)return r.pass?100:50;return Math.min(100,Math.round(100*(r.low?g/r.score:r.score/g)))}
function trialLog(e,pct){if(CFG.mode!=='trial'||!TRIAL.includes(e.id))return;const t=ls.get('dema-trial',{});if(t[e.id]==null||pct>t[e.id]){t[e.id]=pct;ls.set('dema-trial',t)}TRK('tm_trial_'+TRIAL.filter(i=>t[i]!=null).length);
 if(TRIAL.every(id=>t[id]!=null)&&!ls.get('dema-brain',0)){ls.set('dema-brain',1);ls.set('dema-brainAt',Date.now());setTimeout(()=>showBrain(),2800);return true}return false}
function showBrain(t){t=t||ls.get('dema-trial',{});const sc=DIRS.map(([N,n,ids])=>{const v=ids.map(i=>t[i]).filter(x=>x!=null);return{N,n,v:v.length?Math.round(avg(v)):null}});
 const got=sc.filter(x=>x.v!=null),hi=got.reduce((a,b)=>b.v>a.v?b:a,got[0]),lo=got.reduce((a,b)=>b.v<a.v?b:a,got[0]);
 const line=!hi||hi.v-lo.v<6?'У&nbsp;тебя ровный профиль&nbsp;— тренажёр подтянет всё сразу.':`Твоя сильная сторона&nbsp;— <b>${hi.n}</b>. И&nbsp;хорошая новость: ${lo.n} отлично тренируется.`;
 const done=TRIAL.filter(i=>t[i]!=null).length;
 $('brw').innerHTML=`<div class="brk">Пробный доступ · ${done} из&nbsp;7</div><div class="brh">Твой мозг сегодня</div><div class="brb">${sc.map(x=>`<div class="brr"><div class="l"><span>${x.N}</span><span>${x.v==null?'не пройдено':x.v+'%'}</span></div><div class="t"><div class="f" data-w="${x.v||0}"></div></div></div>`).join('')}</div>
 <div class="brp" style="margin-top:16px">${line}</div><div class="brbot"><div class="brp">Чтобы поддерживать молодость мозга, достаточно 2&nbsp;минут в&nbsp;день.</div><button class="brgo" id="brgo">Продолжить тренировки →</button></div>`;
 document.body.dataset.ex='schulte';show('s-brain');document.body.classList.add('ingame');later(()=>document.querySelectorAll('.brr .f').forEach(f=>f.style.width=f.dataset.w+'%'),200);SND.goal();
 $('brgo').onclick=()=>showPay(done)}
function showPay(done){done=done||7;let mode='f';const d=document.createElement('div');d.className='pzd';
 const dots=[...Array(CFG.total)].map((_,i)=>`<i class="${i==CFG.total-1?'fin':i==done-1?'b cur':i<done?'b':''}">${i==CFG.total-1?'★':''}</i>`).join('');
 const sk=[['Внимание','rgb(226,72,48)','rgb(242,160,64)'],['Скорость','rgb(214,51,108)','rgb(246,128,140)'],['Память','rgb(108,92,231)','rgb(96,165,250)'],['Гибкость','rgb(20,170,150)','rgb(250,204,21)']];
 d.innerHTML=`<div class="pzs"><div class="pzx" aria-label="Закрыть">✕</div><div class="pzi"><div class="pzt2">Фитнес для&nbsp;мозга</div><div class="pzsub">Ежедневные тренировки по&nbsp;2&nbsp;минуты</div>
 <div class="pzg"><div class="pzh" style="left:calc((100% - 56px)/15*${(done-1)%15+.5} + ${((done-1)%15)*4}px)">ты здесь</div><div class="dg">${dots}</div></div><div class="pze"><span>${done} из&nbsp;${CFG.total} тренировок</span><span>мозг в&nbsp;форме</span></div>
 <div class="pzseg"><button class="on" data-m="f">Навсегда</button><button data-m="m">Помесячно</button></div><div class="pzp" id="pzp"></div>
 <div class="pzc">${sk.map(([n,c,c2],i)=>`<span style="--c:${c};--c2:${c2};--d:${.4+i*.35}s;--d2:${2+i*.5}s"><i></i>${n}</span>`).join('')}</div>
 <button class="pzb" id="pzb">Продолжить</button></div></div>`;
 const price=()=>{d.querySelector('#pzp').innerHTML=mode=='f'?'<b>35 €</b><div>один раз&nbsp;— навсегда</div>':'<b>19 €</b><div>в месяц, можно отменить</div>'};
 d.onclick=ev=>{const sg=ev.target.closest('.pzseg button');if(sg){mode=sg.dataset.m;d.querySelectorAll('.pzseg button').forEach(b=>b.classList.toggle('on',b===sg));price();SND.ok();return}
  if(ev.target.closest('#pzb')){window.open(mode=='f'?CFG.payForever:CFG.payMonthly,'_blank','noopener');return}
  if(ev.target.closest('.pzx')||ev.target===d){d.classList.remove('on');setTimeout(()=>d.remove(),400)}};
 price();document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'))}

/* ===== Награды: всплывающее окно ===== */
const AWI={check:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 medal:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21 12 18.5 16.5 21 15 13.5"/></svg>',
 up:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16l5-5 4 4 7-7M15 8h5v5"/></svg>',
 steps:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19v-4M12 19V10M19 19V5"/></svg>'};
const AW={
 week:{c:'o',sh:'s1',t:'Неделя без пропусков',s:'Привычка уже начала складываться.',n:'7',w:'дней',i:'check',b:'Открыть подарок недели',go:'gift'},
 month:{c:'v',sh:'s2',t:'Месяц внимания',s:'Так работает нейропластичность.',n:'30',w:'дней',i:'medal',b:'Скидка 50% на курс',go:'course'},
 record:{c:'o',sh:'s1',t:'Новый личный рекорд',s:'Лучший результат за всё время.',n:'',w:'',i:'up',b:'Повторить ещё раз',go:null},
 lvl1:{c:'t',sh:'s3',t:'Уровень 1 пройден',s:'Сертификат Института ждёт тебя.',n:'1',w:'уровень',i:'steps',b:'Получить сертификат',go:'cert'},
 lvl2:{c:'t',sh:'s3',t:'Уровень 2 пройден',s:'Сертификат Института ждёт тебя.',n:'2',w:'уровень',i:'steps',b:'Получить сертификат',go:'cert'},
 lvl3:{c:'t',sh:'s3',t:'Все 90 дней пройдены',s:'Ты прошёл весь тренажёр.',n:'3',w:'уровень',i:'steps',b:'Получить сертификат',go:'cert'}};
/* куда ведёт кнопка — заполним ссылками, когда будут страницы */
const AWGO={gift:null,course:'https://humanpotential.pro/catalog',cert:'CERT'};
function closeAward(){const d=document.querySelector('.awd');if(!d)return;d.classList.remove('on');setTimeout(()=>d.remove(),350)}
function showAward(key,pct,ov){const a=Object.assign({},AW[key],ov||{});if(!AW[key])return;closeAward();
 const d=document.createElement('div');d.className='awd aw-'+a.c;
 d.innerHTML=`<div class="awp"><div class="awi"><div class="awx" aria-label="Закрыть"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></div>
 <div class="awk">Твоя награда</div><div class="awt">${a.t}</div><div class="aws">${a.s}</div>
 <div class="awa"><div class="awsc"><div class="awsh ${a.sh}"></div><div class="awbig">${a.n}</div><div class="awg"><span>${a.w}</span><i>${AWI[a.i]}</i></div></div></div>
 <div class="awpc">${pct}</div>
 <button class="awb">${a.b} →</button></div></div>`;
 d.addEventListener('click',ev=>{if(ev.target.closest('.awb')){const u=AWGO[a.go];if(u==='CERT'){setTimeout(()=>showCert(+key.slice(3)||1),380)}else if(u)window.open(u,'_blank','noopener');else if(a.go===null&&key==='record')setTimeout(()=>play(lv),380)}closeAward()});
 document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));SND.award();
 const got=ls.get('dema-awards',{});got[key]=Date.now();ls.set('dema-awards',got)}
/* серия дней: отмечаем день, когда пройдено хотя бы одно упражнение */
function markDay(){const days=ls.get('dema-days',[]),t=new Date().toISOString().slice(0,10);if(!days.includes(t)){days.push(t);ls.set('dema-days',days)}
 let n=0,d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(days.includes(k)){n++;d.setDate(d.getDate()-1)}else break}return n}
/* история попыток — только личные результаты человека */
function logTry(key,score,low){const h=ls.get('dema-hist',{});(h[key]=h[key]||[]).push({s:score,l:low?1:0,t:Date.now()});if(h[key].length>200)h[key].shift();ls.set('dema-hist',h);last={key,score,low}}
let last=null;
/* лучший честный показатель: рост → лучше прошлых попыток → то, что всегда растёт */
function awLine(streak){const h=ls.get('dema-hist',{});let bestUp=0,lowUp=1;
 for(const k in h){const a=h[k];if(a.length<2)continue;const f=a[0].s,low=a[0].l;const b=low?Math.min(...a.map(x=>x.s)):Math.max(...a.map(x=>x.s));
  const up=low?(f-b)/f:(b-f)/Math.max(f,1);if(up>bestUp){bestUp=up;lowUp=low}}
 const p=Math.round(bestUp*100);if(p>=3)return `${lowUp?'Ты на':'Твой результат<br>вырос на'} <b>${p}%</b>${lowUp?' быстрее,<br>чем в первый раз':''}`;
 if(last){const a=(h[last.key]||[]).slice(0,-1);if(a.length>=3){const w=a.filter(x=>last.low?x.s>last.score:x.s<last.score).length,q=Math.round(w/a.length*100);if(q>=50)return `Лучше, чем <b>${q}%</b><br>твоих прошлых попыток`}}
 const total=Object.values(h).reduce((n,a)=>n+a.length,0);
 return streak>=3?`<b>${streak}</b> ${plural(streak,'день','дня','дней')} подряд<br>без пропусков`:`<b>${total}</b> ${plural(total,'упражнение','упражнения','упражнений')}<br>уже пройдено`}
function checkAwards(){const n=markDay(),got=ls.get('dema-awards',{});
 let key=null;if(n>=30&&!got.month)key='month';else if(n>=7&&n%7==0&&!got['week'+n]){key='week';got['week'+n]=1;ls.set('dema-awards',got)}
 if(key)setTimeout(()=>showAward(key,awLine(n)),2600)}

/* ===== Программа 90 дней ===== */
const PDAY=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4-10*36e5)/864e5); // новый день начинается в 10:00
const lvlOf=d=>Math.ceil(d/30);
const PR={get(){const p=ls.get('dema-prog',{});if(p.start==null){p.start=PDAY();p.done={};p.d2={};p.bar={};ls.set('dema-prog',p)}return p},save(p){ls.set('dema-prog',p)}};
const FOREVER=()=>CFG.mode=='forever';
function calDay(){return Math.max(1,PDAY()-PR.get().start+1)}
function maxOpen(){if(FOREVER())return 90;const p=PR.get();let k=Math.min(90,calDay());while(k<90&&p.d2[k])k++;return k}
function dayState(d){const p=PR.get();if(!CFG.levels.includes(lvlOf(d)))return 'pay';if(p.done[d])return 'done';if(d>maxOpen())return 'future';
 if(!FOREVER()){const cd=calDay();if(cd<=90&&Math.ceil(d/7)<Math.ceil(Math.min(cd,90)/7))return 'missed'}return 'open'}
const exOf=d=>EX.findIndex(e=>e.day==d);
function curDay(){const m=maxOpen();for(let d=1;d<=m;d++){const s=dayState(d);if(s=='open')return d}return Math.min(m,90)}
function progDone(e,lv2){if(CFG.mode=='trial'||!e.day)return;const p=PR.get();const first=!p.done[e.day];p.done[e.day]=1;if(lv2||e.one)p.d2[e.day]=1;PR.save(p);{const nd=Object.keys(p.done).length;if([1,3,7,14,30,60,90].includes(nd))TRK('tm_day_'+nd);if(lv2)TRK('tm_level2')}
 if(first&&e.day%7==0&&e.day<=84){const w=e.day/7;setTimeout(()=>{if(!document.querySelector('.pzd,.bnx'))showBonus(w)},1500)}
 if(first){const n=Object.keys(p.done).length;const L=lvlOf(e.day),all=[...Array(30)].every((_,i)=>p.done[(L-1)*30+i+1]);if(all&&!(p.lv||{})[L]){p.lv=p.lv||{};p.lv[L]=1;PR.save(p);setTimeout(()=>L==3&&n>=90?show90():showAward('lvl'+L,`Пройдено <b>${30*L}</b> ${plural(30*L,'день','дня','дней')}<br>из 90`),2600);return true}}}
function nextIdx(){if(CFG.mode=='trial'){const t=ls.get('dema-trial',{});const id=TRIAL.find(i=>t[i]==null&&i!=EX[cur].id)||TRIAL[(TRIAL.indexOf(EX[cur].id)+1)%TRIAL.length];return EX.findIndex(e=>e.id==id)}
 const d=EX[cur].day+1;if(d>90)return -1;const s=dayState(d);return s=='open'||s=='done'?exOf(d):-1}


/* ===== Бонус недели: задание вне приложения после каждых 7 дней ===== */

/* стеклянные предметы для бонусов */
const GLS=(()=>{let n=0;return (vb,body)=>{const id='gl'+(++n);return `<svg class="gls" viewBox="${vb}"><defs><linearGradient id="${id}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${body.replace(/FILL/g,`url(#${id})`).replace(/HI/g,`url(#${id}h)`)}</svg>`}})();
const GO={
 hand:()=>GLS('0 0 120 140','<path d="M38 132c-14-8-24-26-26-44l-4-26c-1-6 8-8 10-2l8 22V22c0-7 10-7 10 0v40V12c0-7 10-7 10 0v50V16c0-7 10-7 10 0v48V28c0-7 10-7 10 0v62c0 20-8 34-22 42z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 26c0-5 6-5 6 0v24" stroke="HI" stroke-width="4" stroke-linecap="round" fill="none"/>'),
 car:()=>GLS('0 0 160 90','<path d="M14 62V48c0-4 2-7 6-8l18-4 16-18c3-3 6-4 10-4h36c4 0 7 1 10 4l18 18 14 3c4 1 6 4 6 8v15c0 3-2 5-5 5H19c-3 0-5-2-5-5z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M58 22h20v16H44zM84 22h18l14 16H84z" fill="#fff" fill-opacity=".35"/><circle cx="44" cy="68" r="12" fill="FILL" stroke="#fff" stroke-width="2.5"/><circle cx="118" cy="68" r="12" fill="FILL" stroke="#fff" stroke-width="2.5"/><path d="M26 46h20" stroke="HI" stroke-width="4" stroke-linecap="round"/>'),
 book:()=>GLS('0 0 140 100','<path d="M70 22C56 12 34 10 12 14v72c22-4 44-2 58 8z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 22c14-10 36-12 58-8v72c-22-4-44-2-58 8z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 30c12-2 24-1 34 3M24 44c12-2 24-1 34 3M82 33c10-4 22-5 34-3M82 47c10-4 22-5 34-3" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round" fill="none"/>'),
 phones:()=>GLS('0 0 120 110','<path d="M18 70V58a42 42 0 0 1 84 0v12" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="9" stroke-linecap="round"/><path d="M18 70V58a42 42 0 0 1 84 0v12" fill="none" stroke="HI" stroke-width="4" stroke-linecap="round"/><rect x="8" y="62" width="26" height="40" rx="11" fill="FILL" stroke="#fff" stroke-width="2.5"/><rect x="86" y="62" width="26" height="40" rx="11" fill="FILL" stroke="#fff" stroke-width="2.5"/>'),
 eye:()=>GLS('0 0 140 90','<path d="M6 45s24-36 64-36 64 36 64 36-24 36-64 36S6 45 6 45z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5"/><circle cx="70" cy="45" r="20" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="2.5"/><circle cx="70" cy="45" r="8" fill="#fff"/><circle cx="62" cy="37" r="4" fill="#fff"/>'),
 bubble:()=>GLS('0 0 140 120','<path d="M20 12h100c6 0 10 4 10 10v56c0 6-4 10-10 10H58l-26 22 4-22H20c-6 0-10-4-10-10V22c0-6 4-10 10-10z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><text x="70" y="70" text-anchor="middle" font-size="46" font-weight="700" fill="#fff" font-family="Unbounded,sans-serif">Р</text><path d="M38 84 102 28" stroke="#ff8a7a" stroke-width="7" stroke-linecap="round" class="vstr"/>'),
 pens:()=>GLS('0 0 140 100','<path d="M20 86l8-30 52-52 22 22-52 52z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 86l-8-30-52-52-22 22 52 52z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/>'),
 tri:()=>GLS('0 0 100 100','<path d="M50 10 92 86H8z" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 30 30 56" stroke="HI" stroke-width="4" stroke-linecap="round"/>'),
 circ:()=>GLS('0 0 100 100','<circle cx="50" cy="50" r="40" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5"/><path d="M28 34a28 28 0 0 1 16-12" stroke="HI" stroke-width="4" stroke-linecap="round" fill="none"/>'),
 watch:()=>GLS('0 0 120 130','<rect x="50" y="4" width="20" height="12" rx="3" fill="FILL" stroke="#fff" stroke-width="2.5"/><circle cx="60" cy="72" r="50" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="2.5"/><path d="M60 72V40" stroke="#fff" stroke-width="4" stroke-linecap="round" class="vhand"/><circle cx="60" cy="72" r="5" fill="#fff"/><path d="M30 50a36 36 0 0 1 18-14" stroke="HI" stroke-width="4" stroke-linecap="round" fill="none"/>'),
 ear:()=>GLS('0 0 100 130','<path d="M24 50a28 28 0 0 1 56 0c0 16-10 22-16 32-5 8-4 18-12 26-10 10-26 4-28-8" fill="FILL" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/><path d="M40 52a12 12 0 0 1 24 0c0 8-8 10-8 18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')};
const BV={
 clap:(n)=>`<div class="vgo">${GO.hand()}</div><div class="vcl vcl2">${[...Array(n)].map((_,i)=>`<span class="bxg" style="--i:${i}"><b>${i+1}</b><small>${i%2?'топ':'хлоп'}</small></span>`).join('')}</div>`,
 let3:()=>`<div class="vlt">${['Б','Д','Л'].map((x,i)=>`<span class="bxg" style="--i:${i}"><b>${x}</b><small>60 с</small></span>`).join('')}</div>`,
 hands:()=>`<div class="vgo vgs">${GO.pens()}</div><div class="vhd vhd2"><span class="bxg" style="--i:0"><svg viewBox="0 0 100 100"><path d="M50 14 88 84H12z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg><small>правая</small></span><span class="bxg" style="--i:1"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="36" fill="none" stroke="#fff" stroke-width="6"/></svg><small>левая</small></span></div>`,
 palm:()=>`<div class="vgo vbig vpalm">${GO.hand()}<b>А</b></div>`,
 readlisten:()=>`<div class="vrl"><span class="vgo" style="--i:0">${GO.book()}</span><b>+</b><span class="vgo" style="--i:1">${GO.phones()}</span></div><div class="vsub">2 минуты</div>`,
 plate:()=>`<div class="vgo vcar">${GO.car()}</div><div class="vpt"><span class="bxg">${'4721'.split('').map(x=>`<b>${x}</b>`).join('')}</span><i>→</i><span class="bxg vten">10</span></div>`,
 noR:()=>`<div class="vgo vbig">${GO.bubble()}</div><div class="vsub">3 минуты</div>`,
 eyes:()=>`<div class="vey"><span class="vgo" style="--i:0">${GO.eye()}<small>30 с</small></span><i>→</i><span class="bxg" style="--i:1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M2 12c3 4 6.5 5.5 10 5.5S19 16 22 12M5 15.5 3.5 18M9.5 17.3 9 20M14.5 17.3 15 20M19 15.5 20.5 18"/></svg><small>15 вещей</small></span></div>`,
 watch:()=>`<div class="vwt bxg"><svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="44" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="6"/><circle cx="60" cy="64" r="44" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="276" stroke-dashoffset="70" stroke-linecap="round" transform="rotate(-90 60 64)" class="vwa"/><rect x="52" y="6" width="16" height="10" rx="3" fill="#fff"/><text x="60" y="74" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Unbounded,sans-serif">1:00?</text></svg></div>`,
 sound:()=>`<div class="vsn">${[0,1,2,3].map(i=>`<i style="--i:${i}"></i>`).join('')}<span class="vgo vear">${GO.ear()}</span></div><div class="vsub">60 секунд</div>`};

const BVIS={
 clap:n=>({o:GO.hand(),x:`<div class="tx-row">${[...Array(4)].map((_,i)=>`<span style="--i:${i}"><b>${i+1}</b>${i%2?'топ':'хлоп'}</span>`).join('')}<span><b>…</b></span></div>`}),
 let3:()=>({o:'',x:`<div class="tx-let">${['Б','Д','Л'].map((x,i)=>`<b style="--i:${i}">${x}</b>`).join('')}</div><div class="tx-sm">по&nbsp;60&nbsp;секунд</div>`}),
 hands:()=>({o:`<div class="go2">${GO.tri()}${GO.circ()}</div>`,x:`<div class="tx-sm">правая рука · левая рука</div>`}),
 palm:()=>({o:`<div class="vpalm">${GO.hand()}<b>А</b></div>`,x:''}),
 readlisten:()=>({o:`<div class="go2">${GO.book()}${GO.phones()}</div>`,x:`<div class="tx-sm">2&nbsp;минуты</div>`}),
 plate:()=>({o:GO.car(),x:`<div class="tx-plate">4&nbsp;7&nbsp;2&nbsp;1 <i>→</i> 10</div>`}),
 noR:()=>({o:GO.bubble(),x:`<div class="tx-sm">3&nbsp;минуты</div>`}),
 eyes:()=>({o:GO.eye(),x:`<div class="tx-sm">30&nbsp;секунд смотришь → 15&nbsp;вещей вслепую</div>`}),
 watch:()=>({o:`<div class="vwatch">${GO.watch()}<b>1:00?</b></div>`,x:''}),
 sound:()=>({o:`<div class="vsn2">${[0,1,2].map(i=>`<i style="--i:${i}"></i>`).join('')}${GO.ear()}</div>`,x:`<div class="tx-sm">60&nbsp;секунд</div>`})};

const BN3=[
 {tm:'1 минута',a:'Считай и&nbsp;хлопай',d:'Считай вслух до&nbsp;20. На&nbsp;нечётное число хлопни, на&nbsp;чётное&nbsp;— топни. Потом поменяй местами.',o:()=>GO.hand(),c:'#c2522a'},
 {tmr:{k:'rounds',L:['Б','Д','Л'],sec:60},tm:'3 минуты',a:'Называй слова',d:'Нажми «Запустить». Минуту называй вслух слова на&nbsp;«Б», потом на&nbsp;«Д» и&nbsp;на&nbsp;«Л». Считай слова.',o:()=>`<div class="b3let"><b>Б</b><b>Д</b><b>Л</b></div>`,c:'#a3284f'},
 {tm:'2 минуты',a:'Рисуй двумя руками',d:'Возьми ручку в&nbsp;каждую руку. Одновременно рисуй: левой треугольник, правой круг. Повтори 10&nbsp;раз.',o:()=>GO.tri()+GO.circ(),l:['левая рука','правая рука'],c:'#1f6b5c'},
 {tm:'2 минуты',a:'Угадай букву',d:'Попроси кого-нибудь написать пальцем букву у&nbsp;тебя на&nbsp;ладони. Закрой глаза и&nbsp;угадай её. Повтори 10&nbsp;раз.',o:()=>`<div class="vpalm">${GO.hand()}<b>А</b></div>`,c:'#9a6a1c'},
 {tmr:{k:'count',sec:120},tm:'2 минуты',a:'Читай и&nbsp;слушай',d:'Включи аудиокнигу и&nbsp;открой любую книгу. Нажми «Запустить»: 2&nbsp;минуты слушай и&nbsp;читай. Потом перескажи и&nbsp;то, и&nbsp;другое.',o:()=>GO.book()+GO.phones(),c:'#3e3592'},
 {tm:'10 минут на улице',a:'Ищи номера',d:'Выйди на&nbsp;улицу. Складывай цифры в&nbsp;номерах машин. Найди 5&nbsp;номеров, где сумма цифр равна&nbsp;10.',o:()=>GO.car(),l:['4 + 3 + 2 + 1 = 10'],c:'#24508f'},
 {tmr:{k:'count',sec:180},tm:'3 минуты',a:'Говори без «Р»',d:'Нажми «Запустить» и&nbsp;3&nbsp;минуты рассказывай вслух, как прошёл день. Слова с&nbsp;буквой «Р» нельзя. Ошибся&nbsp;— начни фразу заново.',o:()=>GO.bubble(),c:'#8f2f35'},
 {tmr:{k:'count',sec:30,end:'Закрой глаза и&nbsp;называй'},tm:'1 минута',a:'Запомни комнату',d:'Нажми «Запустить» и&nbsp;30&nbsp;секунд смотри на&nbsp;комнату. По&nbsp;сигналу закрой глаза и&nbsp;назови 15&nbsp;предметов и&nbsp;где они стоят.',o:()=>GO.eye(),c:'#1d6a6a'},
 {tmr:{k:'guess'},tm:'3 минуты',a:'Почувствуй минуту',d:'Нажми «Запустить» и&nbsp;закрой глаза. Нажми «Стоп», когда, по-твоему, прошла минута. Сделай 3&nbsp;попытки.',o:()=>`<div class="vwatch">${GO.watch()}<b>1:00?</b></div>`,c:'#7a3e8c'},
 {tmr:{k:'count',sec:60},tm:'1 минута',a:'Слушай звуки',d:'Нажми «Запустить» и&nbsp;закрой глаза. Минуту считай все разные звуки. По&nbsp;сигналу назови их&nbsp;вслух.',o:()=>`<div class="vsn2">${[0,1,2].map(i=>`<i style="--i:${i}"></i>`).join('')}${GO.ear()}</div>`,c:'#2c4f7c'},
 {tmr:{k:'rounds',L:['Б','Д','Л'],sec:60},tm:'3 минуты · повтор',a:'Называй слова',d:'Нажми «Запустить»: по&nbsp;минуте на&nbsp;«Б», «Д» и&nbsp;«Л». Сравни, сколько слов было на&nbsp;2-й неделе и&nbsp;сейчас.',o:()=>`<div class="b3let"><b>Б</b><b>Д</b><b>Л</b></div>`,c:'#a3284f'},
 {tm:'1 минута · повтор',a:'Считай и&nbsp;хлопай',d:'Считай вслух до&nbsp;30. Нечётное&nbsp;— хлопок, чётное&nbsp;— топ. На&nbsp;10, 20 и&nbsp;30&nbsp;— молчи. Потом поменяй хлопок и&nbsp;топ.',o:()=>GO.hand(),c:'#c2522a'}];
const BVK=['clap','let3','hands','palm','readlisten','plate','noR','eyes','watch','sound','let3','clap'];
const BPOS=[['15%','85%'],['85%','20%'],['20%','30%'],['80%','80%'],['50%','15%'],['10%','55%'],['90%','55%'],['50%','90%'],['25%','10%'],['75%','40%'],['30%','75%'],['70%','10%']];
const BON=[
 {t:'Счёт<br>и хлопок',v:()=>BV.clap(6),d:'Считай до&nbsp;20: нечётное&nbsp;— хлопок, чётное&nbsp;— топ. Потом наоборот.',w:'Переключение правил за&nbsp;секунду.',c:['#E8642C','#f2b33d']},
 {t:'Слова<br>на букву',v:BV.let3,d:'60 секунд слова на&nbsp;одну букву, без повторов.',w:'Скорость, с&nbsp;которой мозг достаёт слова.',c:['#d6336c','#E8642C']},
 {t:'Две руки,<br>две фигуры',v:BV.hands,d:'Ручка в&nbsp;каждой руке. Рисуй обе фигуры сразу, 10&nbsp;раз.',w:'Две команды мозга одновременно.',c:['#14aa96','#6c5ce7']},
 {t:'Буква<br>на ладони',v:BV.palm,d:'Глаза закрыты. Тебе пишут букву на&nbsp;ладони&nbsp;— угадай.',w:'Связь касания, образа и&nbsp;смысла.',c:['#f2b33d','#d6336c']},
 {t:'Читаю<br>и слушаю',v:BV.readlisten,d:'Читай под аудио со&nbsp;словами. Перескажи оба.',w:'Внимание на&nbsp;два потока.',c:['#6c5ce7','#3b82f6']},
 {t:'Номера<br>машин',v:BV.plate,d:'Из&nbsp;4 цифр номера получи 10 за&nbsp;20&nbsp;секунд.',w:'Счёт в&nbsp;уме и&nbsp;поиск решения.',c:['#3b82f6','#14aa96']},
 {t:'Без буквы<br>«Р»',v:BV.noR,d:'Рассказывай про день без слов с&nbsp;«Р».',w:'Контроль речи на&nbsp;ходу.',c:['#e2483f','#6c5ce7']},
 {t:'Комната<br>вслепую',v:BV.eyes,d:'Смотри 30&nbsp;секунд, закрой глаза, назови 15&nbsp;вещей и&nbsp;где они.',w:'Память «что где».',c:['#14aa96','#f2b33d']},
 {t:'Чувство<br>минуты',v:BV.watch,d:'Глаза закрыты. Скажи «стоп», когда пройдёт минута. Сверь.',w:'Внутренние часы и&nbsp;фокус.',c:['#E8642C','#6c5ce7']},
 {t:'Звуки<br>за минуту',v:BV.sound,d:'Минуту с&nbsp;закрытыми глазами считай все звуки.',w:'Внимание без зрения.',c:['#3b82f6','#d6336c']},
 {t:'Слова<br>на букву',r:'сравни со&nbsp;2-й неделей',v:BV.let3,d:'Тот&nbsp;же замер: 60&nbsp;секунд на&nbsp;букву.',w:'Видно, насколько ты&nbsp;стала быстрее.',c:['#d6336c','#f2b33d']},
 {t:'Счёт<br>и хлопок',r:'сравни с&nbsp;1-й неделей',v:()=>BV.clap(6),d:'До&nbsp;30. На&nbsp;каждое десятое&nbsp;— тишина.',w:'Три правила вместо двух.',c:['#E8642C','#14aa96']}];
const BPR=['Круто, ты&nbsp;справился&nbsp;— большинство сливается раньше!','Есть! До&nbsp;бонуса доходят далеко не&nbsp;все.','Сделано. Ты&nbsp;уже дальше, чем большинство, кто начинал.'];
const bon={get:()=>ls.get('dema-bonus',{}),set(w){TRK('tm_bonus_'+w);const b=this.get();b[w]=1;ls.set('dema-bonus',b)},open:w=>!!PR.get().done[w*7],lvl:w=>Math.ceil(w*7/30)};
function showBonus(w){const b=BN3[w-1];if(!b)return;const done=bon.get()[w];document.querySelectorAll('.bnx').forEach(x=>x.remove());
 const o=document.createElement('div');o.className='bnx bn3';o.style.setProperty('--c',b.c);
 o.innerHTML=`<div class="b3w">
  <div class="b3top"><span>Бонус ${w}-й недели</span><button class="bxg bxx" aria-label="Закрыть">✕</button></div>
  <div class="b3mid">
   <div class="b3off"><i></i>Офлайн-упражнение</div>
   <div class="b3obj">${b.o()}</div>
   ${b.l?`<div class="b3lbl${b.l.length==2?' two':''}">${b.l.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
  </div>
  <div class="b3txt"><div class="b3tm">${b.tm}</div><div class="b3a">${b.a}</div><div class="b3d">${b.d}</div></div>
  <div class="bxd b3btn${b.tmr?' two':''}">${b.tmr?`<button class="bxg b3run">Запустить</button>`:''}${done?`<div class="bxg bxok">✓ Сделано</div>`:`<button class="bxg bxgo2">Готово <span>→</span></button>`}</div>
 </div>`;
 document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
 let TI=null;const stopT=()=>{if(TI){clearInterval(TI);TI=null}};
 const close=()=>{stopT();o.classList.remove('on');setTimeout(()=>o.remove(),350);if($('s-map').classList.contains('active'))showMap()};
 o.querySelector('.bxx').onclick=close;
 const g=o.querySelector('.bxgo2');if(g)g.onclick=()=>{stopT();bon.set(w);try{SND.ok()}catch(_){}o.querySelector('.bxd').innerHTML=`<div class="bxg bxp">${BPR[(w-1)%BPR.length]}</div>`;setTimeout(close,2600)};
 const run=o.querySelector('.b3run'),ob=o.querySelector('.b3obj'),orig=ob.innerHTML,lb=o.querySelector('.b3lbl');
 const snd=n=>{try{SND[n]()}catch(_){}};const fmt=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
 if(run){let tries=[];run.onclick=()=>{const T=b.tmr;stopT();if(lb)lb.style.visibility='hidden';
  if(T.k=='guess'){if(run.dataset.st=='go'){const sec=(performance.now()-+run.dataset.t0)/1000,df=sec-60;tries.push(df);run.dataset.st='';snd('ok');
     ob.innerHTML=`<div class="b3big"><b>${sec.toFixed(1).replace('.',',')} с</b><small>${Math.abs(df)<1?'Почти точно!':(df>0?'на&nbsp;':'на&nbsp;')+Math.abs(df).toFixed(1).replace('.',',')+' с '+(df>0?'дольше минуты':'быстрее минуты')}</small><small>Попытка ${tries.length} из&nbsp;3</small></div>`;
     run.textContent=tries.length<3?'Ещё попытка':'Заново';if(tries.length>=3)tries=[];return}
   run.dataset.st='go';run.dataset.t0=performance.now();run.textContent='Стоп';snd('start');ob.innerHTML=`<div class="b3big"><b>Глаза закрыты</b><small>Нажми «Стоп», когда пройдёт минута</small></div>`;return}
  const L=T.k=='rounds'?T.L:[null];let r=0,left=T.sec;run.textContent='Заново';
  const paint=()=>{ob.innerHTML=`<div class="b3big">${L[r]?`<em>${L[r]}</em><small>Раунд ${r+1} из&nbsp;${L.length}</small>`:''}<b>${fmt(left)}</b></div>`};
  snd('start');paint();TI=setInterval(()=>{left--;if(left<=3&&left>0)snd('tick');
   if(left<=0){snd('goal');r++;if(r<L.length){left=T.sec;paint();return}stopT();ob.innerHTML=`<div class="b3big"><b>Время!</b>${T.end?`<small>${T.end}</small>`:'<small>Нажми «Готово», если сделала</small>'}</div>`;run.textContent='Ещё раз';if(lb)lb.style.visibility='';return}paint()},1000)}}}
function bonusRow(L){const ws=[1,2,3,4].map(i=>(L-1)*4+i);const B=bon.get();
 return `<div class="pmb"><span class="pmbt">Бонусы недели</span><div class="pmbg">${ws.map(w=>{const o=bon.open(w)&&CFG.levels.includes(L),dn=B[w];
  return `<button class="pmbn${dn?' done':o?' open':''}" data-bw="${w}" ${o?'':'disabled'}><small>${w}-я нед.</small>${dn?'✓':o?'Открыт':IC('lock')}</button>`}).join('')}</div></div>`}
/* Карта программы */
function showMap(){const p=PR.get(),cd=FOREVER()?null:Math.min(calDay(),90),n=Object.keys(p.done).length;
 const lv=[1,2,3].map(L=>{const lock=!CFG.levels.includes(L);return `<div class="pml"><div class="pmh"><b>Уровень ${L}</b><span>дни ${(L-1)*30+1}–${L*30}</span>${lock?`<button class="pmbuy" data-buy="1">Открыть</button>`:''}</div>
  <div class="pmg">${[...Array(30)].map((_,i)=>{const d=(L-1)*30+i+1,s=dayState(d);return `<button class="pmd ${s}${d==curDay()&&s=='open'?' now':''}" data-d="${d}" aria-label="День ${d}">${s=='done'?'✓':s=='missed'||s=='pay'?'<i>'+IC('lock')+'</i>':d}</button>`}).join('')}</div>${bonusRow(L)}</div>`}).join('');
 $('pmap').innerHTML=`<div class="pmk">Фитнес для мозга</div><div class="pmt">Программа на&nbsp;90 дней</div><div class="pms">${n} из&nbsp;90 пройдено${cd?` · сегодня день ${cd}`:''}</div>${lv}
  <div class="pmleg"><span><i class="done"></i>пройдено</span><span><i class="open"></i>доступно</span><span><i class="missed"></i>пропущено</span><span><i class="future"></i>впереди</span></div>
  ${FOREVER()?'':'<div class="pmn">Новое упражнение открывается каждый день в&nbsp;10:00. Пропущенное можно пройти до&nbsp;конца недели программы.</div>'}<button class="pmgift" id="pmgift">Подарить тренажёр</button>`;
 show('s-map')}
function mapClick(ev){const b=ev.target.closest('button');if(!b)return;if(b.id=='pmgift'){showGift();return}if(b.dataset.bw){showBonus(+b.dataset.bw);return}if(b.dataset.buy){showUpgrade();return}const d=+b.dataset.d;if(!d)return;const s=dayState(d);
 if(s=='pay'){showUpgrade();return}if(s=='future'){fb2('Откроется '+(d==maxOpen()+1?'завтра в 10:00':'по расписанию'));return}if(s=='missed'){fb2('Пропущено — можно пройти после 90 дней');return}
 const L=lvlOf(d),p=PR.get();if(L>1&&FOREVER()&&!(p.bar||{})[L]&&Object.keys(p.done).filter(x=>+x<=30).length<25){showBar(L,d);return}intro(exOf(d))}
function fb2(t){const el=document.createElement('div');el.className='toast';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),2200)}

/* Штанга: перед уровнями 2 и 3 */
function showBar(L,d){const w=document.createElement('div');w.className='awd aw-t';w.innerHTML=`<div class="awp" style="margin-top:22vh"><div class="awi"><div class="awx">✕</div><div class="awk">Уровень ${L}</div><div class="awt" style="font-size:24px">Тренировки<br>не&nbsp;начинают со&nbsp;штанги в&nbsp;100&nbsp;кг</div><div class="aws">Пройди уровень 1, и&nbsp;сложные уровни дадутся легко.</div>
 <button class="awb" data-a="1">Начать с&nbsp;уровня 1 →</button><button class="awl" data-a="2">Всё равно открыть уровень ${L}</button></div></div>`;
 w.onclick=ev=>{const a=ev.target.closest('[data-a]')?.dataset.a;if(a=='1')intro(exOf(curDay()));if(a=='2'){const p=PR.get();p.bar=p.bar||{};p.bar[L]=1;PR.save(p);intro(exOf(d))}if(a||ev.target.closest('.awx')||ev.target===w){w.classList.remove('on');setTimeout(()=>w.remove(),350)}};
 document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'))}

/* Предложения: доплата 16 €, скидки 30 € и 25 € */
function sheet(html,onAct){const d=document.createElement('div');d.className='pzd';d.innerHTML=`<div class="pzs ofs"><div class="pzx">✕</div><div class="pzi">${html}</div></div>`;
 d.onclick=ev=>{const b=ev.target.closest('[data-go]');if(b){onAct&&onAct(b.dataset.go);if(b.dataset.go.startsWith('http'))window.open(b.dataset.go,'_blank','noopener');return}if(ev.target.closest('.pzx')||ev.target===d){d.classList.remove('on');setTimeout(()=>d.remove(),400)}};
 document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));SND.pay();return d}


/* ===== Пробный доступ: экран «Что это», список 7 упражнений, окно «зачем» ===== */
const TCOL={att:'rgb(226,72,48)',spd:'rgb(214,51,108)',mem:'rgb(108,92,231)',flx:'rgb(20,170,150)'};
const TSK={schulte:['att','Внимание'],streams:['att','Внимание'],catch:['spd','Скорость'],same:['spd','Скорость'],whatsnew:['mem','Память'],rotate:['flx','Гибкость'],traffic:['flx','Гибкость']};
const HARW='<i><svg viewBox="0 0 24 24" width="60%" height="60%"><path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
const OBIMG='https://humanpotential.github.io/trener/hello.jpg';(new Image()).src=OBIMG;
const OBS=[{t:'Тренажёр<br>мозга',s:'2 минуты в&nbsp;день',l:'Каждые 10&nbsp;лет мозг стареет на&nbsp;20%<small>Это можно изменить тренировками</small>',n:'7 упражнений бесплатно',b:'Начать'},
 {t:'7&nbsp;упражнений<br>бесплатно',s:'по&nbsp;одному на&nbsp;каждый навык, в&nbsp;любом порядке',l:'Каждое&nbsp;— 2&nbsp;минуты',n:'внимание, скорость, память, гибкость',b:'Дальше'},
 {t:'Узнай, как<br>работает твой мозг',s:'после 7&nbsp;упражнений покажем, что у&nbsp;тебя сильнее, а&nbsp;что стоит подтянуть',l:'Готов? Первое упражнение ждёт',n:'без регистрации',b:'Попробовать'}];
function showHello(){stopAll();ls.set('dema-ob-'+CFG.mode,1);document.body.dataset.sk='';document.body.dataset.ex='';
 let ob=document.getElementById('dema-ob');if(ob)ob.remove();ob=document.createElement('div');ob.id='dema-ob';
 const AR='<i class="oba"><svg viewBox="0 0 24 24"><path d="M5 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
 ob.innerHTML=`<div class="obbg"><img src="${OBIMG}" alt=""></div>
 <div class="obtop obh" style="--d:.05s"><div class="obsk"><span>Внимание.<b>Фокус.</b></span><span>Память.<b>Скорость.</b></span><span>Мышление.<b>Гибкость.</b></span></div>
  <div class="oblg">${(document.querySelector('.hd .lfull')||{}).outerHTML||''}</div></div>
 <div class="obhd"><div class="obt"></div><div class="obsub"></div></div>
 <div class="obft"><div class="obl"></div>
  <button class="obc" id="ob-go"><span class="obrow"><span class="obn"></span></span>
  <span class="obb"><span class="obbt"></span>${AR}</span></button></div>`;
 document.body.appendChild(ob);let k=0;const fit=()=>{const T=ob.querySelector('.obt');T.style.fontSize='';let g=parseFloat(getComputedStyle(T).fontSize);while(T.scrollWidth>T.clientWidth+1&&g>30){g-=1;T.style.fontSize=g+'px'}const bb=ob.querySelector('.obb'),c=ob.querySelector('.obc');bb.style.fontSize='';let f=parseFloat(getComputedStyle(bb).fontSize);while(bb.scrollWidth>c.clientWidth-36&&f>20){f-=1;bb.style.fontSize=f+'px'}};
 const put=(first)=>{const o=OBS[k];
  ob.querySelector('.obt').innerHTML=o.t.split('<br>').map((w,i)=>`<span class="obm"><span style="--d:${(first?.15:0)+i*.12}s">${w}</span></span>`).join('<br>');
  ob.querySelector('.obsub').innerHTML=`<span class="obh" style="--d:${first?.45:.25}s">${o.s}</span>`;
  ob.querySelector('.obl').innerHTML=`<span class="obh" style="--d:${first?.6:.32}s">${o.l}</span>`;
  ob.querySelector('.obn').innerHTML=o.n;fit();ob.querySelector('.obbt').textContent=o.b;ob.dataset.k=k;
  ob.querySelectorAll('.obhd,.obl').forEach(x=>{x.classList.remove('rn');void x.offsetWidth;x.classList.add('rn')});
  fit();0};
 const place=()=>{const im=ob.querySelector('.obbg img');if(!im)return;const vw=ob.clientWidth,vh=ob.clientHeight,sb=ob.querySelector('.obsub').getBoundingClientRect().bottom+14;const R=1080/2341,Ht=.205;let H=Math.min(vh*1.02,Math.max((vh-sb+30)/(1-Ht),vh*.7));const W=H*R;im.style.height=H+'px';im.style.width=W+'px';im.style.top=(sb-Ht*H)+'px';im.style.left=((vw-W)/2)+'px'};
 put(true);place();addEventListener('resize',place);
 const close=()=>{TRK('tm_start_'+CFG.mode);ob.classList.add('out');setTimeout(()=>ob.remove(),450);if(CFG.mode=='trial')showTList();else intro(pick())};
 $('ob-go').onclick=close;
 const t0=Date.now(),ready=()=>{const ar=document.getElementById('allrecords');const op=ar?+getComputedStyle(ar).opacity:1;
  return document.readyState=='complete'&&document.visibilityState=='visible'&&op>=.99&&(!document.fonts||document.fonts.status=='loaded')};
 const go=()=>{if(!ob.isConnected)return;place();if(ready()||Date.now()-t0>5000)setTimeout(()=>requestAnimationFrame(()=>{fit();ob.classList.add('anim')}),200);else setTimeout(go,100)};go()}
function trialThumbs(){if(window.__tth)return window.__tth;const pv=$('pv'),keep=pv.innerHTML,o={};const POSE={schulte:()=>pv.querySelectorAll('[data-n]').forEach(x=>{const n=+x.dataset.n;if(n<4)x.classList.add('d');if(n==4)x.classList.add('n')}),
  catch:()=>pv.querySelectorAll('.pho span')[4]?.classList.add('on'),
  traffic:()=>pv.querySelector('.ptl .g')?.classList.add('on'),
  whatsnew:()=>pv.querySelectorAll('.pwd span')[5]?.classList.add('nw'),
  streams:()=>{const L=pv.querySelectorAll('.pst>span');if(L.length==2){L[0].innerHTML='<i style="font-style:normal">К</i><b>7</b><i style="font-style:normal">М</i><i style="font-style:normal">Р</i>';L[1].innerHTML='<i style="font-style:normal">Д</i><i style="font-style:normal">С</i><i style="font-style:normal">Л</i><i style="font-style:normal">Т</i>'}}};
 TRIAL.forEach(id=>{try{preview(id);POSE[id]&&POSE[id]()}catch(_){}o[id]=pv.innerHTML.replace(/\sid="[^"]*"/g,'')});stopAll();pv.innerHTML=keep;return window.__tth=o}
function showTList(){stopAll();const TH=trialThumbs();document.body.dataset.sk='';document.body.dataset.ex='';const t=ls.get('dema-trial',{}),n=TRIAL.filter(i=>t[i]!=null).length;
 $('tlw').innerHTML=`<div class="eyebrow u daytag"><span>Пробный доступ · пройдено ${n} из&nbsp;7</span><button class="maplink" id="tl-hi">Что это?</button></div>
 <div class="ititle u tlti">Выбери упражнение</div>
 <div class="tll">${TRIAL.map((id,k)=>{const e=EX.find(x=>x.id==id);if(!e)return'';const[sk,nm]=TSK[id]||['att',''];const d=t[id]!=null;
  return `<button class="tli${d?' done':''}" data-id="${id}" style="--c:${TCOL[sk]}"><span class="tlv"><span class="pv tpv">${TH[id]||""}</span></span><span class="tlt"><b>${e.title.replace(/<br>/g,' ')}</b><small>${nm}</small></span><span class="tla">${d?'✓':'→'}</span></button>`}).join('')}</div>
 ${n>=7?'<button class="brgo" id="tl-br">Твой мозг сегодня →</button>':'<div class="tlh">Пройди все 7&nbsp;— и&nbsp;увидишь, как работает твой мозг.</div>'}`;
 $('tlw').onclick=ev=>{const b=ev.target.closest('.tli');if(b){intro(EX.findIndex(e=>e.id==b.dataset.id));return}
  if(ev.target.closest('#tl-hi')){const d=sheet(`<div class="ofk">Институт потенциала человека</div><div class="oft">Тренажёр мозга</div><div class="ofsub">7 коротких упражнений, по&nbsp;2&nbsp;минуты. Каждое тренирует свой навык: внимание, скорость, память, гибкость мышления. Проходи в&nbsp;любом порядке.<br><br>Пройдёшь все 7&nbsp;— покажем, что у&nbsp;тебя сильнее, а&nbsp;что стоит подтянуть.</div><button class="pzb" data-go="ok" style="margin-top:20px">Понятно</button><button class="maplink" data-go="full" style="margin-top:14px;display:block;width:100%;text-align:center">Что в&nbsp;полной версии →</button>`,a=>{d.classList.remove('on');setTimeout(()=>d.remove(),400);if(a=='full')showAboutTM()});return}if(ev.target.closest('#tl-br'))showBrain()};
 show('s-tlist')}
function whyPop(e){if(CFG.mode!='trial'||!TRIAL.includes(e.id))return;const seen=ls.get('dema-why',{});if(seen[e.id])return;seen[e.id]=1;ls.set('dema-why',seen);
 const[sk,nm]=TSK[e.id]||['att',''];
 const d=sheet(`<div class="ofk">Тренирует: ${nm}</div><div class="oft">${e.title.replace(/<br>/g,' ')}</div><div class="ofsub">${e.why}</div><div class="abtags">${e.skills.map(x=>`<span>${x}</span>`).join('')}</div><button class="pzb" data-go="play" style="margin-top:20px">Играть</button>`,
  a=>{if(a=='play'){d.classList.remove('on');setTimeout(()=>d.remove(),400);play(1)}})}
/* ===== Экран «О тренажёре» (из плашки «Хочешь такое каждый день?») ===== */
function showAboutTM(){TRK('tm_offer');
 const sk=[['Внимание','rgb(226,72,48)'],['Скорость','rgb(214,51,108)'],['Память','rgb(108,92,231)'],['Гибкость','rgb(20,170,150)']];
 sheet(`<div class="ofk">Тренажёр мозга</div><div class="oft">2&nbsp;минуты в&nbsp;день на&nbsp;90&nbsp;дней</div>
 <div class="tmsk">${sk.map(([n,c],k)=>`<span style="--c:${c};--k:${k}"><i></i>${n}</span>`).join('')}</div>
 <div class="tmab">
  <div>— Ежедневно в&nbsp;10:00 упражнение по&nbsp;2&nbsp;минуты</div>
  <div>— 3&nbsp;уровня сложности, по&nbsp;30&nbsp;дней каждый</div>
  <div>— Подарки, бонусы, диагностика</div>
 </div>
 <div class="tmpay tmanim"><button class="pzb" data-go="${CFG.payForever}">35&nbsp;€<small>навсегда</small></button><button class="pzb alt" data-go="${CFG.payMonthly}">19&nbsp;€<small>в&nbsp;месяц</small></button></div>`)}
document.addEventListener('click',ev=>{
 if(ev.target.closest('#promo')){ev.preventDefault();showAboutTM();return}
 if(ev.target.closest('[data-tl]')){ev.preventDefault();showTList();return}
 const sm=ev.target.closest('.about details.ab summary');if(!sm)return;ev.preventDefault();
 const d=sm.parentElement,p=d.querySelector('p'),li=[...d.querySelectorAll('li')].map(x=>`<span>${x.innerHTML}</span>`).join('');
 sheet(`<div class="oft">${sm.innerHTML}</div><div class="ofsub">${p?p.innerHTML:''}</div>${li?`<div class="abtags">${li}</div>`:''}`)});
function showUpgrade(){const t=ls.get('dema-paidAt',0),left=t?7-Math.floor((Date.now()-t)/864e5):7,cheap=CFG.mode!='forever'&&left>0;
 const L=[1,2,3].map(l=>`<div class="ofl${CFG.levels.includes(l)?' paid':''}"><span><b>Уровень ${l}</b><small>${CFG.levels.includes(l)?'уже оплачен':`дни ${(l-1)*30+1}–${l*30}`}</small></span><i>${CFG.levels.includes(l)?'✓':'+'}</i></div>`).join('');
 sheet(`${cheap?'<div class="ofk">Твои 19 € уже засчитаны</div>':''}<div class="oft">Открой все уровни навсегда</div><div class="ofls">${L}</div>
  <div class="ofp"><b>${cheap?16:35} €</b>${cheap?'<s>35 €</s>':''}</div><div class="ofu">разовая оплата</div><button class="pzb" data-go="${cheap?CFG.payUpgrade:CFG.payForever}">Открыть все уровни${cheap?`<small>осталось ${left} ${plural(left,'день','дня','дней')}</small>`:''}</button>`)}
function showDiscount(kind){const p30=kind==30;const end=ls.get('dema-off'+kind,0)||(()=>{const e=Date.now()+(p30?2:24)*36e5;ls.set('dema-off'+kind,e);return e})();if(Date.now()>end)return;
 const d=sheet(`<div class="ofk">${p30?'Только 2 часа':'Последнее предложение'}</div><div class="oft">${p30?'Твоя скидка на&nbsp;тренировки мозга':'Такой цены больше не&nbsp;будет'}</div>${p30?'<div class="oftm" id="oftm"></div>':'<div class="ofbig">−10&nbsp;€<span>навсегда</span></div>'}
  <div class="ofp"><b>${kind} €</b><s>35 €</s></div><div class="ofu">90 тренировок навсегда</div><button class="pzb" data-go="${p30?CFG.pay30:CFG.pay25}">Забрать за ${kind} €${p30?'':'<small id="oftm"></small>'}</button>`);
 const tick=()=>{const s=Math.max(0,Math.floor((end-Date.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60,el=d.querySelector('#oftm');if(!el||!d.isConnected){clearInterval(iv);return}
  el.innerHTML=p30?[h,':',...String(m).padStart(2,'0'),':',...String(c).padStart(2,'0')].map(x=>x==':'?'<em>:</em>':`<span>${x}</span>`).join(''):`осталось ${h}:${String(m).padStart(2,'0')}:${String(c).padStart(2,'0')}`};const iv=setInterval(tick,1000);tick()}
function showGift(){sheet(`<div class="ofk">Подарок</div><div class="oft">Подари фитнес для&nbsp;мозга</div><div class="ofgift">${IC('gift')}</div><div class="ofsub">90 тренировок по&nbsp;2&nbsp;минуты. Получатель активирует подарок сам, когда удобно.</div>
 <div class="ofp"><b>35 €</b></div><div class="ofu">все уровни навсегда</div><button class="pzb" data-go="${CFG.payGift}">Подарить</button>`)}

/* «Твой мозг ждёт продолжения» — через 24 часа после пробного доступа без покупки */
function showWait(){const t=ls.get('dema-trial',{});showBrain(t);const el=$('brw');el.querySelector('.brk').textContent='Пробный доступ закончился';el.querySelector('.brh').textContent='Твой мозг ждёт продолжения';
 const left=90-Object.keys(t).length;el.querySelector('.brp').innerHTML=`Твои результаты сохранены, впереди ещё ${left}&nbsp;${plural(left,'тренировка','тренировки','тренировок')}.`}
function trialFollowUp(){if(CFG.mode!='trial')return false;const b=ls.get('dema-brainAt',0);if(!b)return false;const h=(Date.now()-b)/36e5;
 if(h>=24*7&&!ls.get('dema-o25s',0)){ls.set('dema-o25s',1);setTimeout(()=>showDiscount(25),600)}else if(h>=72&&!ls.get('dema-o30s',0)){ls.set('dema-o30s',1);setTimeout(()=>showDiscount(30),600)}
 else if(h>=24&&!ls.get('dema-wait',0)){ls.set('dema-wait',1);showWait();return true}return false}

/* Финал: 90 дней пройдены → подкаст за 1 € */
function show90(){const h=ls.get('dema-hist',{}),up=(k,n)=>{const a=h[k];if(!a||a.length<2)return null;const f=a[0].s,b=a[0].l?Math.min(...a.map(x=>x.s)):Math.max(...a.map(x=>x.s));const v=Math.round(Math.abs(b-f)/Math.max(f,1)*100);return v?[n,`на ${v}% ${a[0].l?'быстрее':'лучше'}`]:null};
 const rows=[up('schulte','Таблица Шульте'),up('stroop','Тест Струпа'),up('catch','Поймай круг')].filter(Boolean);
 const w=document.createElement('div');w.className='awd aw-o fin90';w.innerHTML=`<div class="awp"><div class="awi"><div class="awx">✕</div><div class="awk">Поздравляем</div><div class="awt" style="font-size:26px">Тренажёр мозга пройден!</div>
 <div class="awa"><div class="awsc"><div class="awsh s1"></div><div class="awbig">90</div><div class="awg"><span>дней</span><i>★</i></div></div></div>
 ${rows.length?`<div class="f90">${rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`:''}
 <button class="awb" data-a="pod">Забрать подарок →</button></div></div>`;
 w.onclick=ev=>{const a=ev.target.closest('[data-a]');if(a){w.remove();showPodcast();return}if(ev.target.closest('.awx')||ev.target===w){w.classList.remove('on');setTimeout(()=>w.remove(),350)}};
 document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));SND.fanfare();celebrate()}
function showPodcast(){const w=document.createElement('div');w.className='awd aw-v';w.innerHTML=`<div class="awp"><div class="awi"><div class="awx">✕</div><div class="awk">Твой подарок</div><div class="awt" style="font-size:24px">Образовательный подкаст навсегда</div><div class="aws">Более 100 выпусков о&nbsp;мозге, мышлении и&nbsp;будущем. Только для тех, кто прошёл 90&nbsp;дней.</div>
 <div class="awa"><div class="awsc"><div class="awsh s2"></div><div class="awbig">1€</div><div class="awg"><span>навсегда</span><i>${IC('phones')}</i></div></div></div>
 <button class="awb" data-a="go">Забрать за 1 € →</button></div></div>`;
 w.onclick=ev=>{if(ev.target.closest('[data-a]'))window.open(CFG.podcast,'_blank','noopener');if(ev.target.closest('[data-a]')||ev.target.closest('.awx')||ev.target===w){w.classList.remove('on');setTimeout(()=>w.remove(),350)}};
 document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));SND.gift()}

/* Сертификат уровня: именной, сохраняется в PDF через печать */
function showCert(L){const name=ls.get('dema-name','');const w=document.createElement('div');w.className='pzd certd';
 const draw=n=>`<div class="cert" id="cert"><div class="ctl">Institute of<br>Human Potential</div><div class="ctk">Сертификат</div><div class="ctt">Тренажёр мозга<br>Уровень ${L}</div><div class="ctg">выдан</div><div class="ctn">${n||'Твоё имя'}</div><div class="ctd">30 дней тренировки внимания, памяти, скорости и&nbsp;гибкости мышления</div><div class="ctdt">${new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})}</div></div>`;
 w.innerHTML=`<div class="certw"><div class="pzx">✕</div><div id="cbox">${draw(name)}</div><input id="cname" placeholder="Имя и фамилия для сертификата" value="${name.replace(/"/g,'')}"><button class="pzb" id="cprint">Скачать PDF</button></div>`;
 w.onclick=ev=>{if(ev.target.closest('#cprint')){document.body.classList.add('printcert');window.print();setTimeout(()=>document.body.classList.remove('printcert'),500);return}if(ev.target.closest('.pzx')||ev.target===w){w.classList.remove('on');setTimeout(()=>w.remove(),400)}};
 document.body.appendChild(w);w.querySelector('#cname').oninput=e=>{ls.set('dema-name',e.target.value);$('cbox').innerHTML=draw(e.target.value)};requestAnimationFrame(()=>w.classList.add('on'))}

$('b-start').onclick=()=>play(1);
$('b-exit').onclick=()=>intro(cur);$('pmap').onclick=mapClick;
$('b-snd').onclick=()=>{setMute(!MUTE);if(!MUTE)SND.ok()};setMute(MUTE);
const pick=()=>{const h=location.hash.slice(1),k=EX.findIndex(e=>e.id==h);if(k>=0)return k;
 if(CFG.mode=='trial'){const t=ls.get('dema-trial',{});const id=TRIAL.find(i=>t[i]==null)||TRIAL[0];return EX.findIndex(e=>e.id==id)}
 const i=exOf(curDay());return i>=0?i:0};
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h=='brain'){showBrain({schulte:83,streams:95,catch:96,same:92,whatsnew:71,rotate:80,traffic:84});return}if(h=='pay'){showPay(7);return}if(h.startsWith('award-')){showAward(h.slice(6),'Ты на <b>18%</b> быстрее,<br>чем в первый раз');return}intro(pick())});
const boot=()=>{TRK('tm_open_'+CFG.mode);setTimeout(TRKQ,4000);setTimeout(TRKQ,12000);if(CFG.mode!='trial'&&!ls.get('dema-paidAt',0))ls.set('dema-paidAt',Date.now());PR.get();INS.btn();{const bm=location.hash.match(/^#bonus(\d+)$/);if(bm){setTimeout(()=>showBonus(Math.min(12,Math.max(1,+bm[1]))),400)}}if(INS.want)setTimeout(()=>INS.open(),600);if(CFG.mode=='trial')trialThumbs();if(!location.hash||location.hash=='#hello'){if(location.hash=='#hello'||CFG.mode=='trial'||!ls.get('dema-ob-'+CFG.mode,0))showHello();else if(CFG.mode=='trial')showTList();else intro(pick())}else if(CFG.mode=='trial')showTList();else intro(pick());if(!location.hash)trialFollowUp();const hh=location.hash.slice(1);if(hh=='map')showMap();if(hh=='upgrade')showUpgrade();if(hh=='off30')showDiscount(30);if(hh=='off25')showDiscount(25);if(hh=='gift')showGift();if(hh=='bar')showBar(3,61);if(hh=='fin90')show90();if(hh=='podcast')showPodcast();if(hh=='cert')showCert(1);if(hh=='wait'){ls.set('dema-trial',{schulte:83,streams:95,catch:96,same:92,whatsnew:71,rotate:80,traffic:84});showWait()}const h=location.hash.slice(1);if(h=='brain')setTimeout(()=>showBrain({schulte:83,streams:95,catch:96,same:92,whatsnew:71,rotate:80,traffic:84}),300);if(h=='pay')setTimeout(()=>showPay(7),300);if(h.startsWith('award-'))setTimeout(()=>showAward(h.slice(6),'Ты на <b>18%</b> быстрее,<br>чем в первый раз'),400)};
Object.assign(CFG,window.DEMA_CFG||{});if(CFG.mode!=='trial')document.body.classList.add('paid');EX=(window.DEMA_EX||[]).map(f=>typeof f=='function'?f(H):f).sort((a,b)=>(a.order||0)-(b.order||0));boot();
}

};
if(document.readyState==="complete")window.DEMA_RUN();else window.addEventListener("load",window.DEMA_RUN);
