// import React, { useState, useEffect, useRef } from "react";
// import { ChevronDown } from "lucide-react";
// import * as flags from "country-flag-icons/react/3x2";

// function ContactFormComponent() {
//   // Data for the dropdown. In a real app, this might come from props or a shared state/context.
//   const contactOptions = [
//     "Comunicarse con representante de ventas local",
//     "Deseo postular a un trabajo",
//     "Necesito ayuda de RRHH",
//   ];

//   const countryCodes = [
//     { name: "Chile", code: "+56", iso: "CL", Flag: flags.CL },
//     { name: "Argentina", code: "+54", iso: "AR", Flag: flags.AR },
//     { name: "Bolivia", code: "+591", iso: "BO", Flag: flags.BO },
//     { name: "Brasil", code: "+55", iso: "BR", Flag: flags.BR },
//     { name: "Colombia", code: "+57", iso: "CO", Flag: flags.CO },
//     { name: "Costa Rica", code: "+506", iso: "CR", Flag: flags.CR },
//     { name: "Ecuador", code: "+593", iso: "EC", Flag: flags.EC },
//     { name: -"México", code: "+52", iso: "MX", Flag: flags.MX },
//     { name: "Nicaragua", code: "+505", iso: "NI", Flag: flags.NI },
//     { name: "Panamá", code: "+507", iso: "PA", Flag: flags.PA },
//     { name: "Paraguay", code: "+595", iso: "PY", Flag: flags.PY },
//     { name: "Perú", code: "+51", iso: "PE", Flag: flags.PE },
//     { name: "Uruguay", code: "+598", iso: "UY", Flag: flags.UY },
//   ];

//   const [formData, setFormData] = useState({
//     nombreCompleto: "",
//     emailCorporativo: "",
//     empresa: "",
//     countryCode: "+56",
//     telefono: "",
//     motivoDeContacto: "",
//     mensaje: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.nombreCompleto)
//       newErrors.nombreCompleto = "El nombre completo es requerido.";
//     if (!formData.emailCorporativo) {
//       newErrors.emailCorporativo = "El email corporativo es requerido.";
//     } else if (!/\S+@\S+\.\S+/.test(formData.emailCorporativo)) {
//       newErrors.emailCorporativo = "El formato del email es inválido.";
//     }
//     if (!formData.empresa)
//       newErrors.empresa = "El nombre de la empresa es requerido.";
//     if (!formData.telefono) newErrors.telefono = "El teléfono es requerido.";
//     if (!formData.motivoDeContacto)
//       newErrors.motivoDeContacto = "Debe seleccionar un motivo.";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       console.log("Formulario enviado:", formData);
//       // Here you would typically send the data to a server
//       alert("Consulta enviada con éxito!");
//     } else {
//       console.log("Errores de validación:", errors);
//     }
//   };

//   const selectedCountry = countryCodes.find(
//     (c) => c.code === formData.countryCode
//   );

//   return (
//     <section className="bg-white py-10 px-4 md:px-[60px]">
//       <div className=" ">
//         <div className="text-center font-barlow leading-6 tracking-[1.25%] ">
//           <h2 className=" text-2xl md:text-4xl font-medium  text-[#0C0C0C]">
//             Comienza a transformar{" "}
//             <span className="text-[#002EFF] font-bold">
//               tu experiencia de atención
//             </span>
//           </h2>
//           <p className="text-[16px] mt-2 font-medium text-[#0C0C0C] mb-6 md:mb-8">
//             Solicita una consultoría y descubre cómo nuestras soluciones pueden
//             impulsar tu negocio.
//           </p>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="max-w-2xl mx-auto mt-8 text-[16px]"
//           noValidate
//         >
//           <div className="space-y-4 font-inter font-normal  leading-6 tracking-[0.5%] ">
//             {/* Nombre Completo */}
//             <div>
//               <label
//                 htmlFor="nombreCompleto"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Nombre completo <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="nombreCompleto"
//                 id="nombreCompleto"
//                 placeholder="Nombre completo"
//                 value={formData.nombreCompleto}
//                 onChange={handleChange}
//                 className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none focus:ring-2 ${
//                   errors.nombreCompleto
//                     ? "border-red-500 focus:ring-red-500"
//                     : "border-gray-300 focus:ring-blue-500"
//                 }`}
//               />
//               {errors.nombreCompleto && (
//                 <p className="text-red-500 text-xs mt-1">
//                   {errors.nombreCompleto}
//                 </p>
//               )}
//             </div>

//             {/* Email Corporativo */}
//             <div>
//               <label
//                 htmlFor="emailCorporativo"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Email corporativo <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="email"
//                 name="emailCorporativo"
//                 id="emailCorporativo"
//                 placeholder="Email corporativo"
//                 value={formData.emailCorporativo}
//                 onChange={handleChange}
//                 className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none focus:ring-2 ${
//                   errors.emailCorporativo
//                     ? "border-red-500 focus:ring-red-500"
//                     : "border-gray-300 focus:ring-blue-500"
//                 }`}
//               />
//               {errors.emailCorporativo && (
//                 <p className="text-red-500 text-xs mt-1">
//                   {errors.emailCorporativo}
//                 </p>
//               )}
//             </div>

//             {/* Empresa */}
//             <div>
//               <label
//                 htmlFor="empresa"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Empresa <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="empresa"
//                 id="empresa"
//                 placeholder="Empresa"
//                 value={formData.empresa}
//                 onChange={handleChange}
//                 className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none focus:ring-2 ${
//                   errors.empresa
//                     ? "border-red-500 focus:ring-red-500"
//                     : "border-gray-300 focus:ring-blue-500"
//                 }`}
//               />
//               {errors.empresa && (
//                 <p className="text-red-500 text-xs mt-1">{errors.empresa}</p>
//               )}
//             </div>

//             {/* Teléfono */}
//             <div>
//               <label
//                 htmlFor="telefono"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Teléfono <span className="text-red-500">*</span>
//               </label>
//               <div className="flex">
//                 <div className="relative" ref={dropdownRef}>
//                   <button
//                     type="button"
//                     onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                     className="flex items-center justify-between w-32 p-3 border border-r-0 border-gray-300 rounded-l-md focus:outline-none bg-white text-sm"
//                   >
//                     <span className="flex items-center">
//                       {selectedCountry && (
//                         <selectedCountry.Flag className="w-6 h-4 mr-2" />
//                       )}
//                       {formData.countryCode}
//                     </span>
//                     <ChevronDown
//                       className={`w-4 h-4 transition-transform ${
//                         isDropdownOpen ? "transform rotate-180" : ""
//                       }`}
//                     />
//                   </button>
//                   {isDropdownOpen && (
//                     <ul className="absolute z-10 w-max mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
//                       {countryCodes.map((country) => (
//                         <li
//                           key={country.name}
//                           className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
//                           onClick={() => {
//                             setFormData((prev) => ({
//                               ...prev,
//                               countryCode: country.code,
//                             }));
//                             setIsDropdownOpen(false);
//                           }}
//                         >
//                           <country.Flag className="w-6 h-4 mr-3" />
//                           <span>
//                             {country.name} ({country.code})
//                           </span>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//                 <input
//                   type="tel"
//                   name="telefono"
//                   id="telefono"
//                   placeholder="Teléfono"
//                   value={formData.telefono}
//                   onChange={handleChange}
//                   className={`w-full text-[#66686C] p-2.5 border rounded-r-md focus:outline-none focus:ring-2 ${
//                     errors.telefono
//                       ? "border-red-500 focus:ring-red-500"
//                       : "border-gray-300 focus:ring-blue-500"
//                   }`}
//                 />
//               </div>
//               {errors.telefono && (
//                 <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
//               )}
//             </div>

//             {/* Motivo de Contacto */}
//             <div>
//               <label
//                 htmlFor="motivoDeContacto"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Motivo de contacto <span className="text-red-500">*</span>
//               </label>
//               <select
//                 name="motivoDeContacto"
//                 id="motivoDeContacto"
//                 value={formData.motivoDeContacto}
//                 onChange={handleChange}
//                 className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none focus:ring-2 ${
//                   errors.motivoDeContacto
//                     ? "border-red-500 focus:ring-red-500"
//                     : "border-gray-300 focus:ring-blue-500"
//                 }`}
//               >
//                 <option value="" disabled>
//                   Selecciona una opción
//                 </option>
//                 {contactOptions.map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//               {errors.motivoDeContacto && (
//                 <p className="text-red-500 text-xs mt-1">
//                   {errors.motivoDeContacto}
//                 </p>
//               )}
//             </div>

//             {/* Mensaje */}
//             <div>
//               <label
//                 htmlFor="mensaje"
//                 className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
//               >
//                 Mensaje
//               </label>
//               <textarea
//                 name="mensaje"
//                 id="mensaje"
//                 rows="4"
//                 placeholder="Escribe aquí tu mensaje"
//                 value={formData.mensaje}
//                 onChange={handleChange}
//                 className="w-full text-[#66686C] p-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               ></textarea>
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div className="text-center mt-4 mb-[60px] md:mb-0">
//             <button
//               type="submit"
//               className="w-full md:w-auto bg-[#002EFF] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//             >
//               Solicitar Consulta
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

// export default ContactFormComponent;



import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import * as flags from "country-flag-icons/react/3x2";

function ContactFormComponent() {
  const contactOptions = [
    "Comunicarse con representante de ventas local",
    "Deseo postular a un trabajo",
    "Necesito ayuda de RRHH",
  ];

  const countryCodes = [
    { name: "Chile", code: "+56", iso: "CL", Flag: flags.CL },
    { name: "Argentina", code: "+54", iso: "AR", Flag: flags.AR },
    { name: "Bolivia", code: "+591", iso: "BO", Flag: flags.BO },
    { name: "Brasil", code: "+55", iso: "BR", Flag: flags.BR },
    { name: "Colombia", code: "+57", iso: "CO", Flag: flags.CO },
    { name: "Costa Rica", code: "+506", iso: "CR", Flag: flags.CR },
    { name: "Ecuador", code: "+593", iso: "EC", Flag: flags.EC },
    { name: "México", code: "+52", iso: "MX", Flag: flags.MX },
    { name: "Nicaragua", code: "+505", iso: "NI", Flag: flags.NI },
    { name: "Panamá", code: "+507", iso: "PA", Flag: flags.PA },
    { name: "Paraguay", code: "+595", iso: "PY", Flag: flags.PY },
    { name: "Perú", code: "+51", iso: "PE", Flag: flags.PE },
    { name: "Uruguay", code: "+598", iso: "UY", Flag: flags.UY },
  ];

  const [formData, setFormData] = useState({
    nombreCompleto: "",
    emailCorporativo: "",
    empresa: "",
    countryCode: "+56",
    telefono: "",
    motivoDeContacto: "",
    mensaje: "",
  });

  const [errors, setErrors] = useState({});
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.nombreCompleto)
      newErrors.nombreCompleto = "El nombre completo es requerido.";
    if (!formData.emailCorporativo) {
      newErrors.emailCorporativo = "El email corporativo es requerido.";
    } else if (!/\S+@\S+\.\S+/.test(formData.emailCorporativo)) {
      newErrors.emailCorporativo = "El formato del email es inválido.";
    }
    if (!formData.empresa)
      newErrors.empresa = "El nombre de la empresa es requerido.";
    if (!formData.telefono) newErrors.telefono = "El teléfono es requerido.";
    if (!formData.motivoDeContacto)
      newErrors.motivoDeContacto = "Debe seleccionar un motivo.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Formulario enviado:", formData);
      // Here you would typically send the data to a server
      alert("Consulta enviada con éxito!");
    } else {
      console.log("Errores de validación:", errors);
    }
  };

  const selectedCountry = countryCodes.find(
    (c) => c.code === formData.countryCode
  );

  return (
    <section className="bg-white py-10 px-4 md:px-[60px]">
      <div className=" ">
        <div className="text-center font-barlow leading-6 tracking-[1.25%] ">
          <h2 className=" text-2xl md:text-4xl font-medium  text-[#0C0C0C]">
            Comienza a transformar{" "}
            <span className="text-[#002EFF] font-bold">
              tu experiencia de atención
            </span>
          </h2>
          <p className="text-[16px] mt-2 font-medium text-[#0C0C0C] mb-6 md:mb-8">
            Solicita una consultoría y descubre cómo nuestras soluciones pueden
            impulsar tu negocio.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto mt-8 text-[16px]"
          noValidate
        >
          <div className="space-y-4 font-inter font-normal  leading-6 tracking-[0.5%] ">
            {/* Nombre Completo */}
            <div>
              <label
                htmlFor="nombreCompleto"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Nombre completo <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="nombreCompleto"
                id="nombreCompleto"
                placeholder="Nombre completo"
                value={formData.nombreCompleto}
                onChange={handleChange}
                className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none ${
                  errors.nombreCompleto
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              {errors.nombreCompleto && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.nombreCompleto}
                </p>
              )}
            </div>

            {/* Email Corporativo */}
            <div>
              <label
                htmlFor="emailCorporativo"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Email corporativo <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="emailCorporativo"
                id="emailCorporativo"
                placeholder="Email corporativo"
                value={formData.emailCorporativo}
                onChange={handleChange}
                className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none ${
                  errors.emailCorporativo
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              {errors.emailCorporativo && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.emailCorporativo}
                </p>
              )}
            </div>

            {/* Empresa */}
            <div>
              <label
                htmlFor="empresa"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Empresa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="empresa"
                id="empresa"
                placeholder="Empresa"
                value={formData.empresa}
                onChange={handleChange}
                className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none ${
                  errors.empresa ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.empresa && (
                <p className="text-red-500 text-xs mt-1">{errors.empresa}</p>
              )}
            </div>

            {/* Teléfono */}
            <div>
              <label
                htmlFor="telefono"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Teléfono <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center justify-between w-32 p-3 border border-r-0 border-gray-300 rounded-l-md focus:outline-none bg-white text-sm"
                  >
                    <span className="flex items-center">
                      {selectedCountry && (
                        <selectedCountry.Flag className="w-6 h-4 mr-2" />
                      )}
                      {formData.countryCode}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isDropdownOpen ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isDropdownOpen && (
                    <ul className="absolute z-10 w-max mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                      {countryCodes.map((country) => (
                        <li
                          key={country.name}
                          className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              countryCode: country.code,
                            }));
                            setIsDropdownOpen(false);
                          }}
                        >
                          <country.Flag className="w-6 h-4 mr-3" />
                          <span>
                            {country.name} ({country.code})
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <input
                  type="tel"
                  name="telefono"
                  id="telefono"
                  placeholder="Teléfono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className={`w-full text-[#66686C] p-2.5 border rounded-r-md focus:outline-none ${
                    errors.telefono ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>
              {errors.telefono && (
                <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
              )}
            </div>

            {/* Motivo de Contacto */}
            <div>
              <label
                htmlFor="motivoDeContacto"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Motivo de contacto <span className="text-red-500">*</span>
              </label>
              <select
                name="motivoDeContacto"
                id="motivoDeContacto"
                value={formData.motivoDeContacto}
                onChange={handleChange}
                className={`w-full text-[#66686C] p-2.5 border rounded-md focus:outline-none ${
                  errors.motivoDeContacto
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {contactOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.motivoDeContacto && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.motivoDeContacto}
                </p>
              )}
            </div>

            {/* Mensaje */}
            <div>
              <label
                htmlFor="mensaje"
                className="block text-[16px] font-medium text-[#0c0c0c] mb-1"
              >
                Mensaje
              </label>
              <textarea
                name="mensaje"
                id="mensaje"
                rows="4"
                placeholder="Escribe aquí tu mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                className="w-full text-[#66686C] p-2.5 border border-gray-300 rounded-md focus:outline-none"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center mt-4 mb-[60px] md:mb-0">
            <button
              type="submit"
              className="w-full md:w-auto bg-[#002EFF] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none"
            >
              Solicitar Consulta
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactFormComponent;