const cloudName = "dh1amhkcq"; 
const uploadPreset = "cloudinary-upload-practice";

const imageInput = document.getElementById('imageInput');
const uploadBtn = document.getElementById('uploadBtn');
const loading = document.getElementById('loading');
const imagePreview = document.getElementById('imagePreview');
const imageUrlText = document.getElementById('imageUrl');

uploadBtn.addEventListener('click', () => {
    const file = imageInput.files[0];

    if (!file) {
        alert("Por favor, selecciona una imagen primero.");
        return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    uploadBtn.disabled = true;
    loading.style.display = "block";
    fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error en la subida. Verifica tu configuración.");
        }
        return response.json();
    })
    .then(data => {
        loading.style.display = "none";
        uploadBtn.disabled = false;
        imagePreview.innerHTML = `<img src="${data.secure_url}" class="full-img">`;
        imageUrlText.innerText = `URL: ${data.secure_url}`;
        console.log("Subida exitosa:", data);
    })
    .catch(error => {
        loading.style.display = "none";
        uploadBtn.disabled = false;
        alert("Ocurrió un error: " + error.message);
        console.error("Detalle del error:", error);
    });
});