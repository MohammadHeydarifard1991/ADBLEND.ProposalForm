window.sendProposalEmail = async (serviceId, templateId, publicKey, templateParams) => {
    try {
        const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
        return { success: true, status: response.status };
    } catch (error) {
        return { success: false, error: error.text || error.message || "خطای نامشخص" };
    }
};