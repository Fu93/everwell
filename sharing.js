// In-memory consent for the simulated senior. The other clients are independent.
let sharingEnabled = true;

function familyBlocked() {
  return currentRole === 'caregiver' && !sharingEnabled;
}

function visibleRoster() {
  return coordCohort.filter(client => sharingEnabled || client.id !== WS_FSE_ID);
}

function visibleEvent(event) {
  return Boolean(event.clientId) && (sharingEnabled || event.clientId !== WS_FSE_ID);
}

function renderSharing() {
  const t = translations[curLang];
  const paused = wsPick('已暫停分享', 'In pausa', 'Sharing paused');
  const count = document.getElementById('lblSeniorSharingActiveCount');
  count.textContent = sharingEnabled ? t.lblSeniorSharingActiveCount : paused;
  count.previousElementSibling.classList.toggle('hidden', !sharingEnabled);
  document.getElementById('viewSeniorSharing').toggleAttribute('data-paused', !sharingEnabled);
  for (const name of ['Elena', 'Doctor', 'Coord']) {
    const id = 'lblSeniorStatus' + name;
    document.getElementById(id).textContent = sharingEnabled ? t[id] : paused;
  }
  for (const id of ['btnSeniorViewDossier', 'btnSeniorInviteCaregiver']) {
    document.getElementById(id).closest('button').classList.toggle('hidden', !sharingEnabled);
  }
  const family = document.getElementById('familyPaused');
  family.textContent = wsPick(
    '長者已暫停分享。恢復前無法查看摘要、趨勢或照護圈。',
    'Condivisione sospesa. Riepilogo, tendenze e rete di cura non sono disponibili.',
    'Sharing paused. The senior has paused access to the summary, trends and care circle.'
  );
  family.classList.toggle('hidden', !familyBlocked());
  document.getElementById('dynamicIslandContainer').classList.toggle('hidden', familyBlocked());
  document.getElementById('consultationPaused').textContent = wsPick(
    '個案已暫停分享。請從病患清單查看其他個案。',
    'Condivisione sospesa. Apri Pazienti per consultare gli altri assistiti.',
    'Sharing paused. Open Patients to view other records.'
  );
}

function toggleSharing() {
  if (currentRole !== 'senior') return;
  sharingEnabled = !sharingEnabled;
  // Invalidate the previous record and any unsaved input before reusing a view.
  if (!sharingEnabled) {
    if (docRecordClientId === WS_FSE_ID) {
      docRecordClientId = null;
      docSubTab = 'patients';
      for (const id of ['Header', 'Charts', 'Extra', 'Referral', 'Actions']) {
        document.getElementById('docRecord' + id).replaceChildren();
      }
    }
    if (selectedCoordClientId === WS_FSE_ID) {
      coordSubTabCur = 'priorities';
      openCoordinatorDetail(visibleRoster()[0].id, false);
    }
    document.getElementById('docSummaryActions').replaceChildren();
    document.getElementById('wsReferralAlertText').textContent = '';
  }
  renderSharing();
  renderCoordDashboard();
  renderCoordActivities();
  renderDocPatients();
  renderDocReferrals();
  switchDocSubTab(docSubTab);
  openGdprConsentModal();
  document.getElementById('toggleSharing').focus();
}

function openGdprConsentModal() {
  if (currentRole !== 'senior') return;
  const sheet = document.getElementById('mSheet');
  sheet.style.display = 'flex';
  sheet.classList.remove('hidden');
  document.getElementById('mTitle').textContent = translations[curLang].lblSeniorGdprHead;
  const status = sharingEnabled
    ? wsPick('分享中', 'Attiva', 'Active')
    : wsPick('已暫停', 'In pausa', 'Paused');
  const labels = [
    wsPick('女兒 Elena', 'Figlia Elena', 'Daughter Elena'),
    wsPick('家庭醫師 Dr. Rossi', 'Medico Dr. Rossi', 'Dr. Rossi'),
    wsPick('照護協調員 Giulia', 'Coordinatrice Giulia', 'Coordinator Giulia')
  ];
  document.getElementById('mContent').innerHTML = `
    <div class="space-y-3.5">
      <p class="text-xs text-slate-300 leading-relaxed">${translations[curLang].lblSeniorSharingSub}</p>
      <div role="status" class="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs">
        ${labels.map(label => `<div class="flex justify-between">
          <span>${label}</span><strong class="${sharingEnabled ? 'text-emerald-300' : 'text-amber-300'}">${status}</strong>
        </div>`).join('')}
      </div>
      <button id="toggleSharing" onclick="toggleSharing()"
        class="w-full touch-target rounded-xl font-bold text-sm py-3 ${sharingEnabled ? 'bg-amber-300' : 'bg-emerald-300'} text-slate-950">
        ${sharingEnabled
          ? wsPick('暫停所有分享', 'Sospendi la condivisione', 'Pause all sharing')
          : wsPick('恢復所有分享', 'Riprendi la condivisione', 'Resume all sharing')}
      </button>
    </div>`;
}
