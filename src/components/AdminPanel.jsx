import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { memo, useCallback, useEffect, useState } from "react";
import config from "../data/siteConfig";
import { auth } from "../services/auth";
import { db, doc, getDoc, setDoc } from "../services/firestore";
import { clone, mergeContent, pick, resizeImageFile, splitLines } from "../utils/siteHelpers";
import EduIcon from "./EduIcon";

const fieldSets = {
  stats: [
    { key: "number", label: "Rəqəm", type: "text" },
    { key: "label", label: "Etiket", type: "localized" },
  ],
  info: [
    { key: "title", label: "Başlıq", type: "localized" },
    { key: "body", label: "Mətn", type: "localizedTextarea" },
  ],
  team: [
    { key: "initials", label: "Qısa işarə", type: "text" },
    { key: "title", label: "Başlıq", type: "localized" },
    { key: "body", label: "Mətn", type: "localizedTextarea" },
    { key: "points", label: "Siyahı maddələri", type: "localizedLines" },
  ],
  partners: [
    { key: "tag", label: "Tag", type: "localized" },
    { key: "title", label: "Başlıq", type: "text" },
    { key: "body", label: "Mətn", type: "localizedTextarea" },
    { key: "image", label: "Şəkil URL/path", type: "image" },
  ],
  specialties: [{ key: "$value", label: "İxtisas adı", type: "localized" }],
  news: [
    { key: "tag", label: "Tag", type: "localized" },
    { key: "title", label: "Başlıq", type: "localized" },
    { key: "body", label: "Mətn", type: "localizedTextarea" },
    { key: "image", label: "Şəkil URL/path", type: "image" },
    { key: "url", label: "Link", type: "text" },
  ],
  contactItems: [
    { key: "label", label: "Etiket", type: "localized" },
    { key: "value", label: "Dəyər", type: "localized" },
    { key: "url", label: "Link", type: "text" },
  ],
  contactMaps: [
    { key: "title", label: "Başlıq", type: "localized" },
    { key: "body", label: "Ünvan", type: "localizedTextarea" },
    { key: "url", label: "Xəritə embed linki", type: "text" },
  ],
};

const sectionCardGroups = {
  "/": [
    { key: "stats", title: "Statistika kartları", fields: fieldSets.stats },
    { key: "homeCards", title: "Tədris modeli kartları", fields: fieldSets.info },
    { key: "news", title: "Ana səhifədəki son xəbər kartları", fields: fieldSets.news },
  ],
  "/haqqimizda": [{ key: "aboutCards", title: "Haqqımızda kartları", fields: fieldSets.info }],
  "/rehberlik-heyet": [{ key: "team", title: "Rəhbərlik və heyət kartları", fields: fieldSets.team }],
  "/terefdaslar": [{ key: "partners", title: "Tərəfdaş kartları", fields: fieldSets.partners }],
  "/tedris/ixtisaslar": [{ key: "specialties", title: "İxtisas kartları", fields: fieldSets.specialties }],
  "/tedris/planlar": [{ key: "planCards", title: "Tədris planı kartları", fields: fieldSets.info.concat([{ key: "points", label: "Siyahı maddələri", type: "localizedLines" }]) }],
  "/tedris/proqramlar": [{ key: "programCards", title: "Təhsil proqramı kartları", fields: fieldSets.info }],
  "/ugurlu-telebeler": [{ key: "successfulStudents", title: "Uğurlu tələbə kartları", fields: fieldSets.news }],
  "/xeberler": [{ key: "news", title: "Xəbər kartları", fields: fieldSets.news }],
  "/elaqe": [
    { key: "contactItems", title: "Əlaqə məlumat kartı", fields: fieldSets.contactItems },
    { key: "contactMaps", title: "Xəritə kartları", fields: fieldSets.contactMaps },
  ],
};

function getInitialSectionKey() {
  const rawHash = window.location.hash.replace(/^#/, "");
  const normalized = rawHash && rawHash !== "home" ? rawHash : "/";
  return config.adminSections.some((section) => section.key === normalized) ? normalized : "/";
}

async function fbGet(docId) {
  const snap = await getDoc(doc(db, "siteData", docId));
  return snap.exists() ? snap.data() : null;
}

async function fbSet(docId, data) {
  await setDoc(doc(db, "siteData", docId), data);
}

export default function AdminPanel() {
  const [adminUser, setAdminUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeSectionKey, setActiveSectionKey] = useState(getInitialSectionKey);
  const [managedImages, setManagedImages] = useState({ ...config.defaultImages });
  const [managedContent, setManagedContent] = useState(() => mergeContent(config.defaultContent, {}));
  const [managedData, setManagedData] = useState(() => clone(config.siteData));
  const [status, setStatus] = useState("");

  const t = useCallback((key) => config.dictionary.az[key] ?? key, []);
  const getImage = useCallback((key) => managedImages[key] || config.defaultImages[key] || key, [managedImages]);
  const getContent = useCallback((key) => managedContent[key] || config.defaultContent[key], [managedContent]);
  const sectionLabel = useCallback((key) => t(config.sectionOrder.find((item) => item.key === key)?.labelKey || "home"), [t]);

  useEffect(() => {
    document.title = `Admin Panel | ${t("siteName")}`;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAdminUser(user);
      if (user) {
        const [content, images, data] = await Promise.all([
          fbGet("managedContent").catch(() => null),
          fbGet("managedImages").catch(() => null),
          fbGet("managedData").catch(() => null),
        ]);
        if (content) setManagedContent(mergeContent(config.defaultContent, content));
        if (images) setManagedImages({ ...config.defaultImages, ...images });
        if (data) setManagedData({ ...clone(config.siteData), ...data });
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const onHashChange = () => setActiveSectionKey(getInitialSectionKey());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  async function saveManagedContent(nextContent) {
    await fbSet("managedContent", nextContent);
    setManagedContent(mergeContent(config.defaultContent, nextContent));
  }

  async function saveManagedImages(nextImages) {
    await fbSet("managedImages", nextImages);
    setManagedImages({ ...config.defaultImages, ...nextImages });
  }

  async function saveManagedData(nextData) {
    await fbSet("managedData", nextData);
    setManagedData({ ...clone(config.siteData), ...nextData });
  }

  async function resetAll() {
    if (!confirm("Bütün admin dəyişiklikləri silinsin?")) return;
    setStatus("Sıfırlanır...");
    try {
      await Promise.all([fbSet("managedContent", {}), fbSet("managedImages", {}), fbSet("managedData", {})]);
      setManagedContent(mergeContent(config.defaultContent, {}));
      setManagedImages({ ...config.defaultImages });
      setManagedData(clone(config.siteData));
      setStatus("Bütün dəyişikliklər sıfırlandı.");
    } catch (error) {
      setStatus(`Xəta: ${error.message}`);
    }
  }

  async function resetSection(sectionKey) {
    if (!confirm(`${sectionLabel(sectionKey)} bölməsi standart vəziyyətə qaytarılsın?`)) return;
    const nextContent = clone(managedContent);
    const nextImages = { ...managedImages };
    const nextData = clone(managedData);
    const imageKey = config.defaultContent[sectionKey]?.imageKey;

    delete nextContent[sectionKey];
    if (imageKey) delete nextImages[imageKey];
    (sectionCardGroups[sectionKey] || []).forEach((group) => {
      nextData[group.key] = clone(config.siteData[group.key]);
    });

    setStatus("Sıfırlanır...");
    try {
      await Promise.all([saveManagedContent(nextContent), saveManagedImages(nextImages), saveManagedData(nextData)]);
      setStatus("Bölmə sıfırlandı.");
    } catch (error) {
      setStatus(`Xəta: ${error.message}`);
    }
  }

  function selectSection(sectionKey) {
    const next = config.adminSections.some((section) => section.key === sectionKey) ? sectionKey : "/";
    setActiveSectionKey(next);
    window.history.replaceState(null, "", `#${next}`);
  }

  const editorContext = {
    activeSectionKey,
    getContent,
    getImage,
    managedContent,
    managedData,
    managedImages,
    saveManagedContent,
    saveManagedData,
    saveManagedImages,
    sectionLabel,
    setManagedContent,
    setManagedData,
    setManagedImages,
    setStatus,
    status,
  };

  if (!authReady) {
    return <main className="admin-login"><article className="admin-login-card"><p className="muted">Yüklənir...</p></article></main>;
  }

  if (!adminUser) {
    return <LoginPanel setStatus={setStatus} status={status} />;
  }

  const publicHref = activeSectionKey === "/" ? "/" : `/#${activeSectionKey}`;

  return (
    <section className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <img className="admin-logo" src="assets/rit-logo.svg" alt={t("siteName")} />
          <p>Dəyişən mətnlər, fotolar və bölmələrdə görünən kartlar buradan idarə olunur.</p>
        </div>
        <nav aria-label="Admin bölmələri">
          <p className="admin-nav-title">Sayt bölmələri</p>
          <ul className="admin-nav">
            {config.adminSections.map((section) => (
              <li key={section.key}>
                <button className={section.key === activeSectionKey ? "is-active" : ""} type="button" onClick={() => selectSection(section.key)}>
                  <EduIcon name="edit" /> {t(section.labelKey)}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="admin-nav admin-nav-bottom">
          <li><a href={publicHref} target="_blank" rel="noopener"><EduIcon name="portal" /> Public sayta bax</a></li>
          <li><button type="button" onClick={resetAll}><EduIcon name="reset" /> Bütün dəyişiklikləri sıfırla</button></li>
          <li><button type="button" onClick={() => signOut(auth)}><EduIcon name="logout" /> Çıxış</button></li>
        </ul>
      </aside>
      <div className="admin-main">
        <div className="admin-toolbar">
          <div>
            <p className="eyebrow">Bölmə redaktəsi</p>
            <h1>{sectionLabel(activeSectionKey)}</h1>
            <p>Başlıq, qısa giriş, geniş məlumat və əsas foto ayrıca AZ/EN mətnləri ilə yenilənir.</p>
          </div>
          <div className="admin-actions">
            <a className="button button-dark" href={publicHref} target="_blank" rel="noopener">Saytı aç</a>
          </div>
        </div>
        <SectionEditor {...editorContext} resetSection={resetSection} />
      </div>
    </section>
  );
}

function LoginPanel({ setStatus, status }) {
  async function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("Giriş edilir...");
    try {
      await signInWithEmailAndPassword(auth, String(data.get("email") || "").trim(), String(data.get("password") || ""));
      setStatus("");
    } catch {
      setStatus("Email və ya şifrə yanlışdır.");
    }
  }

  return (
    <main className="admin-login">
      <article className="admin-login-card">
        <img className="admin-logo" src="assets/rit-logo.svg" alt={config.dictionary.az.siteName} />
        <p className="eyebrow">İdarəetmə girişi</p>
        <h1>Admin Panel</h1>
        <p className="muted">Səhifə mətnləri, fotolar və bütün bölmə kartları buradan idarə olunur.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="adminEmail">Email</label>
            <input id="adminEmail" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="field">
            <label htmlFor="adminPassword">Şifrə</label>
            <input id="adminPassword" name="password" type="password" autoComplete="current-password" required />
          </div>
          <button className="button button-dark" type="submit"><EduIcon name="shield" /> Daxil ol</button>
          <p className="status-message">{status}</p>
        </form>
      </article>
    </main>
  );
}

function SectionEditor(props) {
  const {
    activeSectionKey,
    getContent,
    getImage,
    managedContent,
    managedData,
    managedImages,
    resetSection,
    saveManagedContent,
    saveManagedData,
    saveManagedImages,
    sectionLabel,
    setManagedContent,
    setManagedData,
    setManagedImages,
    setStatus,
    status,
  } = props;
  const content = getContent(activeSectionKey);
  const imageKey = content.imageKey;
  const imageValue = getImage(imageKey);

  function updateContent(language, field, value) {
    setManagedContent((current) => ({
      ...current,
      [activeSectionKey]: {
        ...(current[activeSectionKey] || config.defaultContent[activeSectionKey]),
        [field]: {
          ...((current[activeSectionKey] || config.defaultContent[activeSectionKey])[field] || {}),
          [language]: value,
        },
      },
    }));
  }

  function updateSectionImage(value) {
    setManagedImages((current) => ({ ...current, [imageKey]: value || config.defaultImages[imageKey] }));
  }

  async function handleSectionImageFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Şəkil hazırlanır...");
    try {
      updateSectionImage(await resizeImageFile(file));
      setStatus("Şəkil əlavə olundu. Yadda saxla düyməsini sıx.");
    } catch {
      setStatus("Şəkli oxumaq mümkün olmadı.");
    }
  }

  async function save(event) {
    event.preventDefault();
    setStatus("Saxlanır...");
    try {
      await Promise.all([
        saveManagedContent(managedContent),
        saveManagedImages(managedImages),
        saveManagedData(managedData),
      ]);
      setStatus("Dəyişikliklər Firebase-ə saxlanıldı.");
    } catch (error) {
      setStatus(`Xəta: ${error.message}`);
    }
  }

  return (
    <form className="admin-form" onSubmit={save}>
      <div className="admin-editor-grid">
        <section className="admin-panel">
          <div className="panel-head">
            <div>
              <h2>Mətnlər</h2>
              <p>Bu sahələr public saytda seçilmiş dilə görə göstərilir.</p>
            </div>
            <span className="tag">{activeSectionKey}</span>
          </div>
          <div className="language-editor-grid">
            {["az", "en"].map((language) => (
              <article className="language-panel" key={language}>
                <div className="language-panel-title">
                  <span>{language.toUpperCase()}</span>
                  <strong>{language === "az" ? "Azərbaycan dili" : "English"}</strong>
                </div>
                {["title", "lead", "body"].map((field) => (
                  <div className="field" key={field}>
                    <label htmlFor={`${field}-${language}`}>{field === "title" ? "Başlıq" : field === "lead" ? "Qısa giriş" : "Məlumat"}</label>
                    {field === "title" ? (
                      <input id={`${field}-${language}`} value={content[field]?.[language] || ""} onChange={(event) => updateContent(language, field, event.target.value)} required />
                    ) : (
                      <textarea id={`${field}-${language}`} rows={field === "body" ? 8 : 3} value={content[field]?.[language] || ""} onChange={(event) => updateContent(language, field, event.target.value)} required />
                    )}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>
        <aside className="admin-panel media-panel">
          <div className="panel-head">
            <div>
              <h2>Foto</h2>
              <p>URL/path yaz və ya kompüterdən şəkil seç.</p>
            </div>
            <span className="tag">{imageKey}</span>
          </div>
          <img className="section-image-preview" src={imageValue} alt={sectionLabel(activeSectionKey)} />
          <div className="field">
            <label htmlFor="sectionImagePath">Şəkil yolu və ya URL</label>
            <input id="sectionImagePath" type="text" value={imageValue} onChange={(event) => updateSectionImage(event.target.value)} autoComplete="off" />
          </div>
          <div className="upload-row">
            <input className="sr-only-file" id="sectionImageFile" type="file" accept="image/*" onChange={handleSectionImageFile} />
            <label className="file-picker" htmlFor="sectionImageFile"><EduIcon name="image" /> Şəkil seç</label>
            <button className="button button-soft" type="button" onClick={() => updateSectionImage(config.defaultImages[imageKey])}><EduIcon name="reset" /> Fotonu sıfırla</button>
          </div>
          <p className="help-text">Seçilən fayl brauzerdə kiçildilərək saxlanılır.</p>
        </aside>
      </div>
      <CardEditors
        activeSectionKey={activeSectionKey}
        getImage={getImage}
        managedData={managedData}
        setManagedData={setManagedData}
        setStatus={setStatus}
      />
      <div className="admin-savebar">
        <div className="admin-actions">
          <button className="button button-primary" type="submit"><EduIcon name="save" /> Yadda saxla</button>
          <button className="button button-dark" type="button" onClick={() => resetSection(activeSectionKey)}><EduIcon name="reset" /> Bu bölməni sıfırla</button>
        </div>
        <p className={`status-message ${status.includes("saxlan") || status.includes("olundu") ? "success" : ""}`}>{status}</p>
      </div>
    </form>
  );
}

function CardEditors({ activeSectionKey, getImage, managedData, setManagedData, setStatus }) {
  const groups = sectionCardGroups[activeSectionKey] || [];
  if (!groups.length) return null;

  const updateCard = useCallback((groupKey, index, field, value, language) => {
    setManagedData((current) => {
      const currentGroup = current[groupKey] || [];
      const currentItem = currentGroup[index] || {};
      const item = field.key === "$value" ? { ...currentItem } : { ...currentItem };

      if (field.type === "localized" || field.type === "localizedTextarea") {
        if (field.key === "$value") {
          item[language] = value;
        } else {
          item[field.key] = { ...(item[field.key] || {}), [language]: value };
        }
      } else if (field.type === "localizedLines") {
        item[field.key] = { ...(item[field.key] || {}), [language]: splitLines(value) };
      } else {
        item[field.key] = value;
      }

      const nextGroup = currentGroup.slice();
      nextGroup[index] = item;

      return {
        ...current,
        [groupKey]: nextGroup,
      };
    });
  }, [setManagedData]);

  async function uploadCardImage(groupKey, index, field, file) {
    if (!file) return;
    setStatus("Kart fotosu hazırlanır...");
    try {
      const dataUrl = await resizeImageFile(file);
      updateCard(groupKey, index, field, dataUrl);
      setStatus("Kart fotosu əlavə olundu. Yadda saxla düyməsini sıx.");
    } catch {
      setStatus("Kart fotosunu oxumaq mümkün olmadı.");
    }
  }

  return (
    <section className="admin-panel card-editor-panel">
      <div className="panel-head">
        <div>
          <h2>Kartlar</h2>
          <p>Saytda görünən bütün kart məzmunları buradan redaktə olunur.</p>
        </div>
      </div>
      <div className="card-editor-groups">
        {groups.map((group) => (
          <section className="card-editor-group" key={group.key}>
            <h3>{group.title}</h3>
            <div className="card-editor-list">
              {(managedData[group.key] || []).map((item, index) => (
                <article className="managed-card-editor" key={`${group.key}-${index}`}>
                  <div className="managed-card-title">
                    <strong>Kart {index + 1}</strong>
                    <span className="tag">{group.key}</span>
                  </div>
                  <AdminCardPreview getImage={getImage} group={group} item={item} />
                  <div className="managed-card-fields">
                    {group.fields.map((field) => (
                      <ManagedField
                        field={field}
                        groupKey={group.key}
                        index={index}
                        item={item}
                        key={field.key}
                        onChange={updateCard}
                        onUpload={uploadCardImage}
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function AdminCardPreview({ getImage, group, item }) {
  const imageValue = item?.image ? getImage(item.image) : "";
  const title = readPreviewTitle(item);
  const body = readPreviewBody(item);
  const tag = readPreviewTag(item, group);
  const points = readCardLines(item, "points", "az");

  return (
    <div className={`admin-card-preview ${imageValue ? "has-image" : ""}`}>
      {imageValue ? <img src={imageValue} alt="" /> : null}
      <div className="admin-card-preview-body">
        <div className="admin-card-preview-top">
          {item?.number ? <strong className="admin-stat-number">{item.number}</strong> : null}
          {item?.initials ? <span className="admin-avatar">{item.initials}</span> : null}
          {tag ? <span className={`tag ${item?.tagClass || ""}`}>{tag}</span> : null}
        </div>
        <h4>{title || group.title}</h4>
        {body ? <p>{body}</p> : null}
        {points.length ? <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
        {item?.url ? <span className="admin-preview-link">Daha çox</span> : null}
      </div>
    </div>
  );
}

function ManagedField({ field, groupKey, index, item, onChange, onUpload }) {
  const fieldId = `card-${groupKey}-${index}-${field.key}`.replaceAll(/[^a-zA-Z0-9_-]/g, "-");

  if (field.type === "localized" || field.type === "localizedTextarea" || field.type === "localizedLines") {
    return (
      <div className="field card-field-wide">
        <label>{field.label}</label>
        <div className="card-language-fields">
          {["az", "en"].map((language) => {
            const value = field.type === "localizedLines" ? readCardLines(item, field.key, language).join("\n") : readLocalizedCardField(item, field.key, language);
            return (
              <div className="field" key={language}>
                <label htmlFor={`${fieldId}-${language}`}>{language.toUpperCase()}</label>
                {field.type === "localizedTextarea" || field.type === "localizedLines" ? (
                  <textarea id={`${fieldId}-${language}`} rows={field.type === "localizedLines" ? 4 : 3} value={value} onChange={(event) => onChange(groupKey, index, field, event.target.value, language)} />
                ) : (
                  <input id={`${fieldId}-${language}`} type="text" value={value} onChange={(event) => onChange(groupKey, index, field, event.target.value, language)} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (field.type === "image") {
    return (
      <div className="field card-field-wide">
        <label htmlFor={fieldId}>{field.label}</label>
        <input id={fieldId} type="text" value={readCardField(item, field.key)} onChange={(event) => onChange(groupKey, index, field, event.target.value)} autoComplete="off" />
        <div className="upload-row card-upload-row">
          <input className="sr-only-file" id={`${fieldId}-file`} type="file" accept="image/*" onChange={(event) => onUpload(groupKey, index, field, event.target.files?.[0])} />
          <label className="file-picker" htmlFor={`${fieldId}-file`}><EduIcon name="image" /> Kart fotosu seç</label>
        </div>
      </div>
    );
  }

  return (
    <div className="field">
      <label htmlFor={fieldId}>{field.label}</label>
      <input id={fieldId} type="text" value={readCardField(item, field.key)} onChange={(event) => onChange(groupKey, index, field, event.target.value)} autoComplete="off" />
    </div>
  );
}

function readPreviewTitle(item) {
  if (item?.title && typeof item.title === "object") return item.title.az || item.title.en || "";
  if (item?.title) return item.title;
  if (item?.label && typeof item.label === "object") return item.label.az || item.label.en || "";
  if (item?.value && typeof item.value === "object") return item.value.az || item.value.en || "";
  if (item?.az || item?.en) return item.az || item.en;
  return "";
}

function readPreviewBody(item) {
  if (item?.body && typeof item.body === "object") return item.body.az || item.body.en || "";
  if (item?.body) return item.body;
  if (item?.label && item?.value) {
    const label = item.label.az || item.label.en || "";
    const value = item.value.az || item.value.en || "";
    return label && value ? `${label}: ${value}` : value;
  }
  return "";
}

function readPreviewTag(item, group) {
  if (item?.tag && typeof item.tag === "object") return item.tag.az || item.tag.en || "";
  if (item?.tag) return item.tag;
  if (group.key === "news") return "Xəbər";
  return "";
}

function readCardField(item, key) {
  return key === "$value" ? "" : (item?.[key] || "");
}

function readLocalizedCardField(item, key, language) {
  const value = key === "$value" ? item : item?.[key];
  return value?.[language] || "";
}

function readCardLines(item, key, language) {
  const value = item?.[key];
  if (Array.isArray(value)) return value.map((point) => pick(point, language));
  if (value && typeof value === "object") return value[language] || [];
  return [];
}

