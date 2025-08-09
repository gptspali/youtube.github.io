function CameraApp() {
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const [photoDataUrl, setPhotoDataUrl] = React.useState(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    async function initCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (e) {
        setError("Нет доступа к камере. Разрешите доступ в браузере.");
        console.error(e);
      }
    }
    initCamera();
    return () => {
      // Останавливаем треки при размонтировании
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(t => t.stop());
      }
    };
  }, []);

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhotoDataUrl(canvas.toDataURL("image/png"));
  };

  return (
    <div style={{ maxWidth: 360, margin: "20px auto", textAlign: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 22 }}>Сделать фото</h1>
      {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}
      <video ref={videoRef} autoPlay playsInline style={{ width: "100%", border: "1px solid #ccc", borderRadius: 8 }} />
      <button onClick={takePhoto} style={{ marginTop: 12, padding: "8px 14px", fontSize: 16 }}>📸 Сфоткать</button>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      {photoDataUrl && (
        <div style={{ marginTop: 16 }}>
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>Результат</h2>
          <img src={photoDataUrl} alt="Снимок" style={{ width: "100%", borderRadius: 8 }} />
          <a href={photoDataUrl} download="photo.png" style={{ display: "inline-block", marginTop: 10 }}>⬇️ Скачать</a>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CameraApp />);


