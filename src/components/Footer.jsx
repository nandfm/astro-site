import logo from "../assets/astroLogoHeader.png";
import title from "../assets/astroTitle.png";
import Icon from "./Icon";
import titleLogo from "../assets/logoWithTitle.png"

export function Footer() {
    return (
        <footer className="w-full border-t-2 shadow-[0_-3px_3px_0px_gray] bg-white">
            <div className="flex items-center">
                    {/*seção da esquerda (logo, redes sociais) */}
                  <div className="grid p-1 ml-14 gap-14 items-center"></div>   
                        {/*logo e nome da astro */}
                        <div className="flex col-start-1 row-start-1 gap-0 justify-center items-center mt-5">
                             <img src={logo} className="w-20 max-w-none cursor-pointer" />
                             <img src={title} className="h-10 max-w-none cursor-pointer" />
                        </div>
                        {/*Redes sociais*/}
                        <div className="flex col-start-1 row-start-1 ustify-center items-center mt-5 w-40">
                            <p className="mr-2 gap-2 text-gray-500 font-semibold">
                                Siga-Nos
                            </p>
                            <Icon
                                    name="logo-instagram"
                                    className="mr-1 size-5 text-gray-500"
                            />
                            <Icon
                                   name="logo-whatsapp"
                                   className="mr-1 size-5  text-gray-500"
                            />
                        </div>
            </div>
        </footer>
    )
}