/** @format */
import { useState } from "react";
import { Tabs } from "@heroui/react";
import Login from "../Login/Login";
import SignUp from "../SignUp/SignUp";
import { BRAND } from "../../Config/brand.ts";

const listClassName = [
  "w-full rounded-2xl bg-slate-100 p-1.5",
  "**:data-[slot=tabs-tab]:rounded-xl",
  "**:data-[slot=tabs-tab]:bg-transparent",
  "**:data-[slot=tabs-tab]:py-3",
  "**:data-[slot=tabs-tab]:font-bold",
  "**:data-[slot=tabs-tab]:text-slate-700",
  "**:data-[slot=tabs-tab]:shadow-none",
  "**:data-[slot=tabs-tab]:data-[selected=true]:text-[#70263F]",
  "**:data-[slot=tabs-indicator]:rounded-xl",
  "**:data-[slot=tabs-indicator]:bg-white",
  "**:data-[slot=tabs-indicator]:shadow",
].join(" ");

function Auth() {
  // Which tab is open: "login" or "register"
  const [tab, setTab] = useState("login");

  return (
    <div className='min-h-screen bg-slate-100 p-6 flex items-center'>
      <div className='mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 items-center gap-15'>
        {/* left side text */}
        <div>
          <h1 className='text-4xl font-bold tracking-widest text-[#70263F] p-2'>{BRAND.name}</h1>
          <p className='text-slate-400 text-2xl p-3'>Connect with friends and the world around you on Route Posts.</p>

          <div className='mt-10 rounded-3xl bg-white p-4 shadow'>
            <p className='text-[#70263F] uppercase font-bold'>About Route Academy</p>
            <h2 className='font-bold mt-2'>Egypt's Leading IT Training Center Since 2012</h2>
            <p className='mt-3'>
              Route Academy is the premier IT training center in Egypt, established in 2012. We specialize in delivering
              high-quality training courses in programming, web development, and application development. We&apos;ve
              identified the unique challenges people may face when learning new technology and made efforts to provide
              strategies to overcome them.
            </p>
            <div className='mt-4 grid grid-cols-3 gap-3 text-center'>
              <div className='rounded-2xl p-3 bg-[#F2F6FF]'>
                <p className='text-[#70263F] font-bold text-xl'>2012</p>
                <p className='uppercase text-[#8591A2]'>Founded</p>
              </div>
              <div className='rounded-2xl p-3 bg-[#F2F6FF]'>
                <p className='text-[#70263F] font-bold text-xl'>40K+</p>
                <p className='uppercase text-[#8591A2]'>Graduates</p>
              </div>
              <div className='rounded-2xl p-3 bg-[#F2F6FF]'>
                <p className='text-[#70263F] font-bold text-xl'>50+</p>
                <p className='uppercase text-[#8591A2]'>Partner Companies</p>
              </div>
              <div className='rounded-2xl p-3 bg-[#F2F6FF]'>
                <p className='text-[#70263F] font-bold text-xl'>5</p>
                <p className='uppercase text-[#8591A2]'>Branches</p>
              </div>
              <div className='rounded-2xl p-3 bg-[#F2F6FF]'>
                <p className='text-[#70263F] font-bold text-xl'>20</p>
                <p className='uppercase text-[#8591A2]'>Diplomas Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* form side */}
        <div>
          <div className='bg-white text-slate-700 p-6 rounded-2xl shadow-lg'>
            <Tabs className='w-full' selectedKey={tab} onSelectionChange={(key) => setTab(String(key))}>
              <Tabs.ListContainer className='rounded-none bg-transparent'>
                <Tabs.List aria-label='Auth tabs' className={listClassName}>
                  <Tabs.Tab id='login'>
                    Login
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id='register'>
                    Register
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>

              <Tabs.Panel className='pt-3 text-sm text-muted' id='login'>
                <h2 className='font-bold'>Log in to Route Posts</h2>
                <p>Log in and continue your social journey.</p>
                <Login />
              </Tabs.Panel>

              <Tabs.Panel className='pt-3 text-sm text-muted' id='register'>
                <h2 className='font-bold'>Create a new account</h2>
                <p>It is quick and easy.</p>
                <SignUp onSuccess={() => setTab("login")} />
              </Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
