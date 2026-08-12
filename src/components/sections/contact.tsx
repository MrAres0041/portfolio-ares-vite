import { useState, type FormEvent } from 'react';
import TerminalContainer from '../TerminalContainer';
import TerminalText from '../TerminalText';
import { useLanguage } from '../../contexts/LanguageContext'
import glosario from "../../data/Glossarias.json"

interface FormData {
    name: string;
    email: string;
    message: string;
}

const ContactForm = () => {


    return (
        /* Contenedor principal acotado y centrado */
        <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center">
            <div className="mb-8 text-center">
                <Title />
            </div>
            <Form />
        </div>
    );
};

const Form = () => {

    const { language } = useLanguage();

    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        console.log('Enviando datos:', formData);
    };

    const [result, setResult] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        setIsSubmitting(true);
        setResult("EXECUTING_SCRIPT...");

        const formData = new FormData(form);
        formData.append("access_key", "e1868ba7-c689-4e2b-878f-eeb3f4c4ae91");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setResult("SUCCESS: Message sent successfully.");
                form.reset();
            } else {
                setResult(`ERROR: ${data.message || "Failed to send message."}`);
            }
        } catch (error) {
            setResult("ERROR: Network or server error.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <TerminalContainer>
            {/* Formulario / Cuerpo del JSON */}
            <form onSubmit={onSubmit} className="p-6 md:p-8 flex flex-col gap-6">

                {/* Comentario CSS/JS */}
                <p className="text-[#546e7a] text-sm">
                    {language === "es" ? glosario.eng.query[0] : glosario.esp.query[0]}
                </p>

                {/* Fila de Nombre y Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Campo "name" */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-[#3fb950] text-sm font-semibold">
                            {language === "es" ? '"name"' : '"nombre"'}:
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder={language === "es" ? glosario.eng.query[1] : glosario.esp.query[1]}
                            required
                            className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm px-4 py-3 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm"
                        />
                    </div>

                    {/* Campo "email" */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-[#3fb950] text-sm font-semibold">
                            "email":
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder={language === "es" ? glosario.eng.query[2] : glosario.esp.query[2]}
                            required
                            className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm px-4 py-3 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm"
                        />
                    </div>

                </div>

                {/* Campo "message" */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-[#3fb950] text-sm font-semibold">
                        {language === "es" ? '"message"' : '"mensaje"'}:
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={language === "es" ? glosario.eng.query[3] : glosario.esp.query[3]}
                        required
                        className="w-full bg-[#0d131a] border border-[#232a2e] rounded-sm p-4 text-[#c9d1d9] placeholder-[#485662] focus:outline-none focus:border-[#3fb950] transition-colors text-sm resize-none"
                    />
                </div>

                {/* Footer de la terminal: Prompt a la izquierda, Botón a la derecha */}
                <div className="pt-4 border-t border-[#232a2e]/60 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                    <div className="text-sm text-[#8b949e]">
                        [<span className="text-[#3fb950]">user@portfolio</span> ~]$
                    </div>

                    <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-2.5 border border-[#3fb950] text-[#3fb950] hover:bg-[#3fb950]/10 hover:shadow-[0_0_12px_rgba(63,185,80,0.25)] transition-all duration-200 text-xs tracking-wider uppercase font-bold rounded-sm"
                    >
                        {language === "es" ? "RUN_SEND_SCRIPT" : "RUN_ENVIAR_SCRIPT"}
                    </button>
                </div>

            </form>
        </TerminalContainer >
    )

}

const Title = () => {
    const { language } = useLanguage();

    return (
        <div className='flex flex-col gap-2 px-56 py-8 w-full justify-center items-center'>
            <TerminalText size="24">{language === "es" ? glosario.eng.nav[2] : glosario.esp.nav[2]}:</TerminalText>
            <p className='text-xl text-gray-500'>{language === "es" ? glosario.eng.title2 : glosario.esp.title2}</p>
        </div>
    )
}


export default ContactForm;