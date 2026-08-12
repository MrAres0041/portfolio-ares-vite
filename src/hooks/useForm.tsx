import { useState } from 'react';

export default function ContactForm() {
    const [result, setResult] = useState("");

    const onSubmit = async (event: any) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "e1868ba7-c689-4e2b-878f-eeb3f4c4ae91");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        setResult(data.success ? "Success!" : "Error");
    };
}