import React from 'react'

export default function Create_advertise() {
  return (
    <div className=' flex flex-col justify-center items-center lg:min-h-screen w-full px-2 xl:w-[1280px] xl:mx-auto '>

        <main className="flex-1 w-full sm:mx-[2px] lg:mx-auto">
 
       <header className='sticky top-0 z-20 w-full flex items-center justify-between h-12 px-9 py-12 border-b
        border-neutral-300 bg-neutral-50  lg:h-16 '>
            

             <div className='h-12  flex items-center justify-start px-5 lg:hidden '>
               <a href="#">
                    <div className='w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center'>
                    <svg className='size-8' xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </div>
                </a>
                   <div className='font-medium text-2xl pr-5'>ثبت آگهی</div>
          </div>
          <div className='h-12  flex items-center justify-end lg:hidden'>
                <a href="">
                    <div className='flex items-center justify-center font-bold text-main w-40 h-12 border bg-gray-50 rounded-full hover:bg-sky-100'>
                        پاک کردن فرم
                    </div>
                </a>
          </div>
          

         <div className="hidden lg:flex w-full h-12">
            <div className="flex items-center justify-start mr-2 w-1/2 h-10 bg-gray-50">
              <a href="#" className="hidden md:inline-block ml-2">
                <svg className='size-45' data-name="Layer 1" viewBox="0 0 764 242" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><clipPath id="a"><path className="cls-1" fill="none" d="M597.76 213.38a60 60 0 1 1 76.91-35.86 60.09 60.09 0 0 1-76.91 35.86zm30.79-84.57a30 30 0 1 0 17.93 38.45 30 30 0 0 0-17.93-38.45z"></path></clipPath></defs><g><path className="cls-2" fill="#231f20" d="m24.35 189.29 18.53-50.92A15 15 0 0 1 57 128.5h14.26a5 5 0 0 1 4.7 6.71L55 192.71a5 5 0 0 1-4.7 3.29H29.05a5 5 0 0 1-4.7-6.71zM325.8 128.5h126.86a5 5 0 0 1 4.7 6.71l-4.87 13.41a15 15 0 0 1-14.1 9.88H324.8a29.8 29.8 0 0 1-14.52-3.76 1 1 0 0 0-1 0 29.8 29.8 0 0 1-14.52 3.76h-50a29.8 29.8 0 0 1-14.52-3.76 1 1 0 0 0-1 0 29.8 29.8 0 0 1-14.52 3.76h-50.56A45.05 45.05 0 0 1 119.8 196H92a5 5 0 0 1-4.69-6.71l6.08-16.71a10 10 0 0 1 9.4-6.58h17a15 15 0 0 0 13-7.5H117.3a35 35 0 0 1-35-35v-6.25A41.29 41.29 0 0 1 124.54 76c22.52.53 40.26 19.48 40.26 42v10.5h49a1 1 0 0 0 1-1V111a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v16.5a1 1 0 0 0 1 1h48a1 1 0 0 0 1-1V111a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v16.5a1 1 0 0 0 1 1zm-208.5 0h17.5v-11.25a11.26 11.26 0 0 0-12.34-11.19 11.46 11.46 0 0 0-10.16 11.52v5.92a5 5 0 0 0 5 5zM407.55 86a15 15 0 1 0-15-15 15 15 0 0 0 15 15zm16 28a15 15 0 1 0-15-15 15 15 0 0 0 15 15zm-32 0a15 15 0 1 0-15-15 15 15 0 0 0 15 15zM198.8 194a15 15 0 1 0 15 15 15 15 0 0 0-15-15zm-16-28a15 15 0 1 0 15 15 15 15 0 0 0-15-15zm32 0a15 15 0 1 0 15 15 15 15 0 0 0-15-15zm39 0a15 15 0 1 0 15 15 15 15 0 0 0-15-15zm32 0a15 15 0 1 0 15 15 15 15 0 0 0-15-15z"></path><path className="cls-3" fill="#0060ff" d="m723.79 174.11 17.1-47a5 5 0 0 0-3-6.41l-18.8-6.84a5 5 0 0 0-6.41 3l-3.42 9.4-70.47-25.66-10.26 28.2L699 154.46l-3.42 9.39a5 5 0 0 0 3 6.41l18.8 6.84a5 5 0 0 0 6.41-2.99z"></path><g className="cls-4" clip-path="url(#a)"><image transform="translate(558 97)" width="121" height="120" xlink:href="data:image/png;base64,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"></image></g><path className="cls-5" fill="#0084ff" d="m628.55 128.81 10.26-28.2L600 86.51l-53-62.65a5 5 0 0 0-8.51 1.52L503.34 122a5 5 0 0 0 5.54 6.64l80.9-13.89Z"></path><path className="cls-5" fill="#0084ff" d="M627 128a4.38 4.38 0 0 0 3 1c.32 0 .22-.52.46-1.19L640 102a3.12 3.12 0 0 1 1 0c2 0-4-2-4-2-.67-.25.78.52.54 1.19l-9.48 25.74c-.06 1.07-1.73.82-1.06 1.07Z"></path></g>
                </svg>  
            </a></div>
            
            <div className="w-1/2 h-10 flex items-center justify-center gap-x-4 text-gray-500 mx-10 ml-0">
                <a href="" className='flex items-center gap-x-1 hover:text-main'>
                    <svg className='size-8 text-gray-400' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                    </svg>
                    <span className='text-sm'>ذخیره ها</span>
                </a>

                 <a href="" className='flex items-center gap-x-1 hover:text-main'>
                  <svg className='size-8 text-gray-400' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
                    <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-4.03a48.527 48.527 0 0 1-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979Z" />
                    <path d="M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 0 0 1.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0 0 15.75 7.5Z" />
                     </svg>
                    <span className='text-sm'>پیام ها</span>
                </a>
                

                 <a href="" className='flex items-center gap-x-1 hover:text-main'>
                     <svg className='size-8 text-gray-400' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
                     <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd" />
                     </svg>

                    <span className='text-sm'> حساب من</span>
                 </a>
            </div>
        </div>
                    
       </header>

       <div className='hidden lg:flex items-center justify-between p-2 mx-3 my-10'>
        <h2 className='text-2xl font-black'>ثبت آگهی</h2>
             <div className='h-12  flex items-center justify-end'>
                <a href="">
                    <div className='flex items-center justify-center font-bold text-main w-40 h-10 border bg-gray-50 rounded-full hover:bg-sky-100'>
                        پاک کردن فرم
                    </div>
                </a>
          </div>

       </div>

        <section className='flex flex-col  mt-2 lg:flex-row '>
          <div className='w-full lg:w-1/2 flex flex-col mb-4 mx-3 p-6 gap-y-3 order-1 lg:order-2'>
            <p className='mt-4 flex items-start text-base font-semibold'>انتخاب عکس</p>
            <p className="text-right text-heading-5-lighter"><strong>یک تصویر بهتر از هزار کلمه. </strong>با قرار دادن عکس شانس دیده شدن آگهی‌تان را<strong> ۵ برابر </strong>کنید.</p>
            <div className='relative flex gap-5 mt-1 border-b-1 border-gray-300 pb-6'>
              <div className='flex flex-col items-center justify-center w-1/4 aspect-square text-main rounded-xl border-2 border-dashed border-blue-600'>
                <svg className="size-6 stroke-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
              <p className='text-sm mt-2'>افزودن عکس</p>
              </div>
              <div className='flex flex-col items-center justify-center  text-gray-400 w-1/4 aspect-square rounded-xl border-2 border-gray-300 border-dashed '>
                <svg className="size-6 stroke-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                </svg>
              </div>
              <div className='flex flex-col items-center justify-center  text-gray-400 w-1/4 aspect-square  rounded-xl border-2 border-gray-300 border-dashed '>
                <svg className="size-6 stroke-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                </svg>
              </div>
              <div className='flex flex-col items-center justify-center  text-gray-400 w-1/4 aspect-square  rounded-xl border-2 border-gray-300 border-dashed '>
                <svg className="size-6 stroke-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                </svg>
              </div>

              <input className='absolute opacity-0 inset-0 cursor-pointer' type="file"/>
            
            </div>

            <div className='hidden lg:flex flex-col items-start gap-y-2'>
              <p className='text-right'>با ثبت آگهی در شیپور <a className='text-main font-black cursor-pointer' href="">قوانین و مقررات</a> را قبول کرده‌اید </p>
              <button className='flex items-center justify-center text-white bg-main px-9 py-1 rounded-full'>ثبت آگهی</button>
            </div>
          </div>

          <div className='w-full lg:w-1/2 h-200 flex flex-col mx-3 gap-y-3 order-2 lg:order-1'>
             <form className='flex flex-col gap-y-10'>

              <div className='relative w-full floatLabel border-b border-main'>
                <input type="text" className='w-full p-3 bg-transparent focus:outline-none' placeholder=''/>
                <label className='absolute right-0 top-2 text-lg font-semibold text-gray-800 transition duration-200 px-2'>دسته بندی</label>
                <svg className="size-6 absolute top-3 left-0 cursor-pointer" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </div>
              

              <div className='relative w-full floatLabel border-b border-main'>
                <input type="text" className='w-full p-3 bg-transparent focus:outline-none'  placeholder=''/>
                <label className='absolute right-0 top-2 text-lg font-semibold text-gray-800 transition duration-200 px-2'>عنوان آگهی </label>
              </div>

              <div className='relative w-full floatLabel border-b border-main'>
                <textarea type="text" name="" className='w-full p-3 bg-transparent resize-none focus:outline-none' rows={1}></textarea>
                <label className='absolute right-0 top-2 text-lg font-semibold text-gray-800 transition duration-200 px-2'>توضیحات</label>
                 <svg className="size-6 absolute top-3 left-0 cursor-pointer" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </div>

             </form>

             <div className='flex flex-col justify-center p-1 mt-6'>
              <div className='flex items-start  '>
                <h4 className='text-lg font-bold'>نوع کاربر :</h4>
              </div>
              
        

              <div className='flex w-full gap-3 mb-4'>
                <div className='rounded-lg w-1/2'>
                  <input type="radio" id='item1' className='invisible ' name='userType' defaultChecked />
                  <label htmlFor="item1" className='w-full block px-6 py-1 bg-gray-200 border rounded-2xl text-neutral-400 border-neutral-400 radio'>
                    فرد
                  </label>
                </div>

                <div className='rounded-lg w-1/2'>
                  <input type="radio" id='item2' className='invisible' name='userType' />
                  <label  htmlFor="item2" className='w-full block px-6 py-1 bg-gray-200 border rounded-2xl text-neutral-400 border-neutral-400 radio'>
                    شرکت/فروشگاه
                  </label>
                </div>
              </div>

             </div>

              <div className='flex flex-col items-start gap-y-2 lg:hidden '>
                <p className='text-right'>با ثبت آگهی در شیپور <a className='text-main font-black cursor-pointer' href="">قوانین و مقررات</a> را قبول کرده‌اید </p>
              </div>
          </div>

        </section>


          {/* desktop footer */}
        <footer className='hidden lg:flex flex-col w-full shadow s z-20  border-t border-gray-300 '>

        <div className='flex justify-between'>

          <div className='flex px-3 py-5 gap-x-10 w-1/2  bg-neutral-100'> 
            <ul className='flex flex-col items-start gap-y-2'>
              <li className='font-bold' ><a href='#'>شیپور</a></li>
              <li className='text-gray-600'> <a href='#'>درباره شیپور </a></li>
              <li className='text-gray-600'><a href='#'>بلاگ</a></li>
              <li className='text-gray-600'><a href='#'>نقشه سایت</a></li>
              <li className='text-gray-600'><a href='#'>فرصت‌های شغلی</a></li>
            </ul>

            <ul className='flex flex-col items-start gap-y-2'>
              <li className='font-bold' ><a href='#'>راهنمای مشترکین</a></li>
              <li className='text-gray-600'> <a href='#'>سوالات متداول </a></li>
              <li className='text-gray-600'><a href='#'>تماس با پشتیبانی</a></li>
              <li className='text-gray-600'><a href='#'> راهنما و پشتیبانی </a></li>
              <li className='text-gray-600'><a href='#'> قوانین و مقررات</a></li>
            </ul>
    
            <ul className='flex flex-col items-start gap-y-2'>
              <li className='font-bold' ><a href='#'>خدمات</a></li>
              <li className='text-gray-600'> <a href='#'> همه‌ی فروشگاه‌ها </a></li>
              <li className='text-gray-600'> <a href='#'> همه مشاوران </a></li>
              <li className='text-gray-600'> <a href='#'> دانلود آلونک </a></li>
            </ul>
          </div>

          <div className='flex justify-end px-3 py-5 w-1/2 bg-neutral-100'>
          <div className='flex items-center gap-x-2 ml-6'>
            <a href=""><div className='size-28 w-auto h-auto'><img src="/public/images/samandehi.png" alt="" /></div> </a>
            <a href=""> <div className='size-28 w-auto h-auto'><img src="/public/images/enamad.png" alt="" /></div></a>
            <a href=""> <div className='size-28 w-auto h-auto'><img src="/public/images/ecunion.png" alt="" /></div></a>
            
          </div>
            
            <div className='flex flex-col gap-y-3'>

                <div className='border-1 px-2 border-gray-500 shadow rounded flex justify-between '>
                  <div className='flex flex-col ml-4 p-1 items-start '>
                    <p className='text-sm'>اپلیکیشن اندروید</p>
                    <div className='text-xl font-black'>دانلود مستقیم</div>
                  </div>
                  <div className='flex items-center justify-center'>
                    <a href=""><svg className="size-9 text-main" xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 48 48" fill="currentColor">
                          <g fill="currentColor">
                            <path d="M24 37.1L13 24h22zM20 4h8v4h-8zm0 6h8v4h-8z"/>
                            <path d="M20 16h8v11h-8zM6 40h36v4H6z"/>
                          </g>
                        </svg>

                      </a>
                  </div>
                  
                </div>
                <div className='border-1 px-2 border-gray-500 shadow rounded flex justify-between'>
                  <div className='flex flex-col ml-4 p-1 items-start  '>
                    <p className='text-sm'>اپلیکیشن IOS</p>
                    <p className='text-xl font-black'>سیب اپ</p>
                  </div>
                  <div className='flex items-center justify-center '>
                    <a href=""><svg className='size-9' xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
                      <path fill="#0883d9" d="M36.232,23.985c0-5.865,4.766-8.51,4.966-8.636c-2.596-3.993-6.79-4.467-8.362-4.468	c-3.643,0-6.863,2.022-8.585,2.022c-1.797,0-4.418-2.121-7.363-2.022c-3.843,0.075-7.363,2.346-9.334,5.691	c-1.397,2.396-1.947,5.217-1.896,8.087c0.002,0.113,0.017,0.228,0.02,0.341H36.32C36.279,24.671,36.243,24.337,36.232,23.985z"></path><path fill="#0883d9" d="M30.565,7.063C32.261,5.191,33.21,2.621,33.06,0c-2.346,0-5.066,1.372-6.788,3.394	c-1.348,1.672-2.795,4.293-2.271,6.913C26.422,10.607,29.043,9.085,30.565,7.063z"></path><path fill="#0370c8" d="M17.511,45c2.771,0,3.794-1.848,7.413-1.848c3.37,0,4.418,1.848,7.338,1.848	c3.07,0,5.092-2.795,6.913-5.567c2.295-3.218,3.07-6.288,3.169-6.414c-0.094,0-5.287-2.112-6.026-8.019H5.678	c0.157,5.311,2.228,10.79,4.671,14.309C12.27,42.055,14.441,45,17.511,45z"></path>
                      </svg>
                      </a>
                  </div>
                </div>

                <div className='border-1 px-2 border-gray-500 shadow rounded items-center flex justify-between '>
                  <div className='flex flex-col ml-4 p-1 items-start  '>
                    <p className='text-xl font-black'>همه‌ی مارکت‌ها </p>
                  </div>
                  <div className='flex items-center justify-center '>
                    <a href="">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fill-rule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clip-rule="evenodd" />
                          </svg>

                      </a>
                  </div>
                  
                </div>

            </div>

          </div>
        </div>

          <div className='flex h-10 p-1 bg-indigo-100'>
            <div className='w-1/2 mx-2  flex items-center justify-start '>
                <p> این سایت متعلق به شیپور است</p>
            </div>
            <div className='flex items-center justify-end gap-9 w-1/2 mx-2'>
                  <a href=""><svg className='size-9' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="none"><rect width="256" height="256" fill="#fff" rx="60"/><rect width="256" height="256" fill="#0A66C2" rx="60"/><path fill="#fff" d="M184.715 217.685h29.27a4 4 0 0 0 4-3.999l.015-61.842c0-32.323-6.965-57.168-44.738-57.168c-14.359-.534-27.9 6.868-35.207 19.228a.32.32 0 0 1-.595-.161V101.66a4 4 0 0 0-4-4h-27.777a4 4 0 0 0-4 4v112.02a4 4 0 0 0 4 4h29.268a4 4 0 0 0 4-4v-55.373c0-15.657 2.97-30.82 22.381-30.82c19.135 0 19.383 17.916 19.383 31.834v54.364a4 4 0 0 0 4 4ZM38 59.627c0 11.865 9.767 21.627 21.632 21.627c11.862-.001 21.623-9.769 21.623-21.631C81.253 47.761 71.491 38 59.628 38C47.762 38 38 47.763 38 59.627Zm6.959 158.058h29.307a4 4 0 0 0 4-4V101.66a4 4 0 0 0-4-4H44.959a4 4 0 0 0-4 4v112.025a4 4 0 0 0 4 4Z"/></g></svg></a>
                  <a href=""><svg className='size-9' xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 256 256"><g fill="none"><rect width="256" height="256" fill="url(#skillIconsInstagram0)" rx="60"/><rect width="256" height="256" fill="url(#skillIconsInstagram1)" rx="60"/><path fill="#fff" d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604h.031Zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396c0 26.688-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413c0-26.704.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5c3.5-3.5 6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563v.025Zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12v.004Zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355c0 28.361 22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355h.002Zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334c-18.41 0-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334Z"/><defs><radialGradient id="skillIconsInstagram0" cx="0" cy="0" r="1" gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)" gradientUnits="userSpaceOnUse"><stop stop-color="#FD5"/><stop offset=".1" stop-color="#FD5"/><stop offset=".5" stop-color="#FF543E"/><stop offset="1" stop-color="#C837AB"/></radialGradient><radialGradient id="skillIconsInstagram1" cx="0" cy="0" r="1" gradientTransform="matrix(22.25952 111.2061 -458.39518 91.75449 -42.881 18.441)" gradientUnits="userSpaceOnUse"><stop stop-color="#3771C8"/><stop offset=".128" stop-color="#3771C8"/><stop offset="1" stop-color="#60F" stop-opacity="0"/></radialGradient></defs></g></svg></a>
                  <a href=""><svg className='size-9' xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 256 209"><path fill="#55acee" d="M256 25.45a105.04 105.04 0 0 1-30.166 8.27c10.845-6.5 19.172-16.793 23.093-29.057a105.183 105.183 0 0 1-33.351 12.745C205.995 7.201 192.346.822 177.239.822c-29.006 0-52.523 23.516-52.523 52.52c0 4.117.465 8.125 1.36 11.97c-43.65-2.191-82.35-23.1-108.255-54.876c-4.52 7.757-7.11 16.78-7.11 26.404c0 18.222 9.273 34.297 23.365 43.716a52.312 52.312 0 0 1-23.79-6.57c-.003.22-.003.44-.003.661c0 25.447 18.104 46.675 42.13 51.5a52.592 52.592 0 0 1-23.718.9c6.683 20.866 26.08 36.05 49.062 36.475c-17.975 14.086-40.622 22.483-65.228 22.483c-4.24 0-8.42-.249-12.529-.734c23.243 14.902 50.85 23.597 80.51 23.597c96.607 0 149.434-80.031 149.434-149.435c0-2.278-.05-4.543-.152-6.795A106.748 106.748 0 0 0 256 25.45"/></svg></a>
                  </div>
          </div>
        </footer>

          {/* mobile footer */}
      <footer className=' left-0  fixed w-full bottom-0 z-20 bg-white border-t border-gray-300 p-4 lg:hidden'>
       <button className='w-full h-12 text-white bg-main rounded-full '>ثبت</button>
      </footer>
          </main>
    </div>
  )
}
