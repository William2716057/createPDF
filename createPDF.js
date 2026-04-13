const script = document.createElement('script');
script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
document.head.appendChild(script);

script.onload = () => {
const { jsPDF } = window.jspdf;
const doc = new jsPDF();

doc.text("Hello World!", 10, 10);
doc.save("example.pdf");
};
