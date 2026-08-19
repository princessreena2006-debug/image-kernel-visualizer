const imageInput = document.getElementById("imageInput");
const originalCanvas = document.getElementById("originalCanvas");
const outputCanvas = document.getElementById("outputCanvas");

const originalCtx = originalCanvas.getContext("2d");
const outputCtx = outputCanvas.getContext("2d");

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    const image = new Image();

    image.onload = function () {

        let width = image.width;
        let height = image.height;

        const maxWidth = 500;
        const maxHeight = 400;

        if (width > maxWidth) {
            height = height * (maxWidth / width);
            width = maxWidth;
        }

        if (height > maxHeight) {
            width = width * (maxHeight / height);
            height = maxHeight;
        }

        originalCanvas.width = width;
        originalCanvas.height = height;

        outputCanvas.width = width;
        outputCanvas.height = height;

        originalCtx.drawImage(
            image,
            0,
            0,
            width,
            height
        );

        outputCtx.drawImage(
            image,
            0,
            0,
            width,
            height
        );
    };

    image.onerror = function () {
        alert("Unable to load this image.");
    };

    image.src = URL.createObjectURL(file);
});


function applyKernel(kernel) {

    const width = originalCanvas.width;
    const height = originalCanvas.height;

    const inputImageData = originalCtx.getImageData(
        0,
        0,
        width,
        height
    );

    const outputImageData = outputCtx.createImageData(
        width,
        height
    );

    const input = inputImageData.data;
    const output = outputImageData.data;

    const kernelSize = kernel.length;
    const half = Math.floor(kernelSize / 2);

    for (let y = 0; y < height; y++) {

        for (let x = 0; x < width; x++) {

            let red = 0;
            let green = 0;
            let blue = 0;

            for (let ky = 0; ky < kernelSize; ky++) {

                for (let kx = 0; kx < kernelSize; kx++) {

                    const pixelX = x + kx - half;
                    const pixelY = y + ky - half;

                    if (
                        pixelX >= 0 &&
                        pixelX < width &&
                        pixelY >= 0 &&
                        pixelY < height
                    ) {

                        const pixelIndex =
                            (pixelY * width + pixelX) * 4;

                        const kernelValue =
                            kernel[ky][kx];

                        red += input[pixelIndex] * kernelValue;
                        green += input[pixelIndex + 1] * kernelValue;
                        blue += input[pixelIndex + 2] * kernelValue;
                    }
                }
            }

            const outputIndex =
                (y * width + x) * 4;

            output[outputIndex] =
                Math.min(255, Math.max(0, red));

            output[outputIndex + 1] =
                Math.min(255, Math.max(0, green));

            output[outputIndex + 2] =
                Math.min(255, Math.max(0, blue));

            output[outputIndex + 3] = 255;
        }
    }

    outputCtx.putImageData(
        outputImageData,
        0,
        0
    );
}


const sharpenKernel = [
    [0, -1, 0],
    [-1, 5, -1],
    [0, -1, 0]
];


const blurKernel = [
    [1 / 9, 1 / 9, 1 / 9],
    [1 / 9, 1 / 9, 1 / 9],
    [1 / 9, 1 / 9, 1 / 9]
];


function displayKernel(kernel, name) {

    const kernelDisplay =
        document.getElementById("kernelDisplay");

    let html = `<h3>${name}</h3>`;

    html += `<div class="kernel-grid">`;

    for (let row of kernel) {

        for (let value of row) {

            html += `
                <div class="kernel-cell">
                    ${Number(value).toFixed(2)}
                </div>
            `;
        }
    }

    html += `</div>`;

    kernelDisplay.innerHTML = html;
}


function blurImage() {

    applyKernel(blurKernel);

    displayKernel(
        blurKernel,
        "Blur Kernel"
    );
}


function sharpenImage() {

    applyKernel(sharpenKernel);

    displayKernel(
        sharpenKernel,
        "Sharpen Kernel"
    );
}
const edgeKernel = [
    [-1, -1, -1],
    [-1,  8, -1],
    [-1, -1, -1]
];

function edgeImage() {

    applyKernel(edgeKernel);

    displayKernel(
        edgeKernel,
        "Edge Detection Kernel"
    );
}
const laplacianKernel = [
    [0, -1, 0],
    [-1, 4, -1],
    [0, -1, 0]
];

function laplacianImage() {

    applyKernel(laplacianKernel);

    displayKernel(
        laplacianKernel,
        "Laplacian Kernel"
    );
}
const sobelXKernel = [
    [-1, 0, 1],
    [-2, 0, 2],
    [-1, 0, 1]
];

function sobelXImage() {

    applyKernel(sobelXKernel);

    displayKernel(
        sobelXKernel,
        "Sobel X Kernel"
    );
}
function gradientMagnitudeImage() {

    const width = originalCanvas.width;
    const height = originalCanvas.height;

    const inputImageData = originalCtx.getImageData(
        0,
        0,
        width,
        height
    );

    const input = inputImageData.data;

    const outputImageData = outputCtx.createImageData(
        width,
        height
    );

    const output = outputImageData.data;

    for (let y = 1; y < height - 1; y++) {

        for (let x = 1; x < width - 1; x++) {

            let gx = 0;
            let gy = 0;

            const sobelX = [
                [-1, 0, 1],
                [-2, 0, 2],
                [-1, 0, 1]
            ];

            const sobelYKernel = [
    [-1, -2, -1],
    [0, 0, 0],
    [1, 2, 1]
];

function sobelYImage() {
    applyKernel(sobelYKernel);
    displayKernel(sobelYKernel, "Sobel Y Kernel");
}

            for (let ky = -1; ky <= 1; ky++) {

                for (let kx = -1; kx <= 1; kx++) {

                    const pixelX = x + kx;
                    const pixelY = y + ky;

                    const pixelIndex =
                        (pixelY * width + pixelX) * 4;

                    const gray =
                        (input[pixelIndex] +
                         input[pixelIndex + 1] +
                         input[pixelIndex + 2]) / 3;

                    gx += gray *
                        sobelX[ky + 1][kx + 1];

                    gy += gray *
                        sobelY[ky + 1][kx + 1];
                }
            }

            const magnitude =
                Math.sqrt((gx * gx) + (gy * gy));

            const value =
                Math.min(255, magnitude);

            const outputIndex =
                (y * width + x) * 4;

            output[outputIndex] = value;
            output[outputIndex + 1] = value;
            output[outputIndex + 2] = value;
            output[outputIndex + 3] = 255;
        }
    }

    outputCtx.putImageData(
        outputImageData,
        0,
        0
    );

    displayKernel(
        [
            ["Gx", "Gy", "G"],
            ["Sobel", "Sobel", "√(Gx² + Gy²)"],
            ["X", "Y", "Magnitude"]
        ],
        "Gradient Magnitude"
    );
}
originalCanvas.addEventListener("click", function(event) {

    const rect = originalCanvas.getBoundingClientRect();

    const scaleX =
        originalCanvas.width / rect.width;

    const scaleY =
        originalCanvas.height / rect.height;

    const x =
        Math.floor((event.clientX - rect.left) * scaleX);

    const y =
        Math.floor((event.clientY - rect.top) * scaleY);

    inspectPixel(x, y);

});
document.getElementById("sobelYButton").addEventListener("click", function () {

    const sobelY = [
        [-1, -2, -1],
        [0, 0, 0],
        [1, 2, 1]
    ];

    applyKernel(sobelY);

    displayKernel(sobelY, "Sobel Y Kernel");

});