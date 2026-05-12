const chatForm =
  document.getElementById("chat-form");

const userInput =
  document.getElementById("user-input");

const chatBox =
  document.getElementById("chat-box");

const fileInput =
  document.getElementById("file-input");

let uploadedFile = null;

/* FILE */

fileInput.addEventListener(
  "change",
  (e) => {

    uploadedFile =
      e.target.files[0];

    appendMessage(
      "bot",
      `File dipilih: ${uploadedFile.name}`
    );
  }
);

/* CHAT */

chatForm.addEventListener(
  "submit",
  async (e) => {

    e.preventDefault();

    const message =
      userInput.value.trim();

    if (!message) return;

    appendMessage(
      "user",
      message
    );

    userInput.value = "";

    const formData =
      new FormData();

    formData.append(
      "message",
      message
    );

    if (uploadedFile) {

      formData.append(
        "document",
        uploadedFile
      );
    }

    try {

      const response =
        await fetch(
          "/chat",
          {
            method: "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      appendMessage(
        "bot",
        data.reply
      );

    } catch (err) {

      appendMessage(
        "bot",
        "Terjadi kesalahan"
      );
    }
  }
);

/* MESSAGE */

function appendMessage(
  sender,
  text
) {

  const div =
    document.createElement("div");

  div.classList.add(
    "message",
    sender
  );

  div.innerHTML =
    marked.parse(text);

  chatBox.appendChild(div);

  chatBox.scrollTop =
    chatBox.scrollHeight;
}