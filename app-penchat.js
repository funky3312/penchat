/**
 * Penchat v2.0 — Mobile & Tablet Zero-Friction Studio Adapter (app-penchat.js)
 * - 3-Tier Top Chrome: [1] Action & 2 Main Weapons Bar + [2] Top Fixed Ink Bar + [3] Live Visual Page Thumbnail Bar
 * - 100% Full-Fit Unclipped Stage for Photos, Camera, Clipboard, Screen Capture & PDFs
 * - One-Take Continuous Multi-Page Recording & 120Hz PLL Seamless Multi-Page Replay
 * - 0.001s Synchronous Clipboard Link Copy on [중단·링크복사] & [실시간 공유]
 */
{
  const PENCHAT_DEFAULT_COLOR = '#dc2626';
  const PENCHAT_RTDB_BASE_URL = 'https://penchat-net-default-rtdb.asia-southeast1.firebasedatabase.app';

  const _origSetProblemCard = GraphApp.prototype.setProblemCard;
  const _origOpenMultiPdfOnBoard = GraphApp.prototype.openMultiplePdfPagesOnBoard;
  const _origFitPdfBoardToViewport = GraphApp.prototype._fitPdfBoardToCurrentViewport;
  const _origResetPdfBoardTopFit = GraphApp.prototype._resetPdfBoardViewToTopFit;
  const _origSyncPdfBoardAspect = GraphApp.prototype._syncPdfBoardResolvedAspectIfNeeded;
  const _origFinalizeSlideSeg = GraphApp.prototype._finalizeCurrentSlideAudioSegmentBeforeSwitch;
  const _origBeginNextSlideSeg = GraphApp.prototype._beginNextSlideAudioSegmentAfterSwitch;
  const _origSyncPlaylistNavUI = GraphApp.prototype.syncLessonPlaylistNavBarUI;
  const _origSyncAudioRecUI = GraphApp.prototype.syncAudioRecordUI;
  const _origRefreshLivePillDOM = GraphApp.prototype._refreshLiveStatusPillDOM;
  const _origEnterAudioFromViewer = GraphApp.prototype.enterAudioLectureFromViewer;
  const _origRender = GraphApp.prototype.render;
  const _origSetActiveInkTool = GraphApp.prototype.setActiveInkTool;
  const _origSetInkColor = GraphApp.prototype.setInkColor;
  const _origSetInkDockPosition = GraphApp.prototype.setInkDockPosition;
  const _origSyncInkUiVisibility = GraphApp.prototype.syncInkUiVisibility;
  const _origGetPillSideMargin = GraphApp.prototype._getPillRemoteSideMarginPx;
  const _origResolvePillPx = GraphApp.prototype._resolvePillRemoteDomPx;
  const _origSyncSharePromoUI = GraphApp.prototype.syncShareModalPromoBannerUI;
  const _origSyncCloudAuthUI = GraphApp.prototype.syncCloudAuthUI;
  const _origRenderViewerHotspots = GraphApp.prototype._renderSmartViewerHotspots;
  const _origGetStudentEndingCtx = GraphApp.prototype._getStudentEndingSlideContext;
  const _origRestoreFromCloudShareId = GraphApp.prototype.restoreFromCloudShareId;
  const _origPlayAudioSync = GraphApp.prototype.playAudioSync;
  const _origSaveCurrentToMyLibrary = GraphApp.prototype.saveCurrentToMyLibrary;
  const _origRenderMyLibraryList = GraphApp.prototype.renderMyLibraryList;
  const _origOpenCloudHubModal = GraphApp.prototype.openCloudHubModal;
  const _origFinalizeDirectWorkspaceOpen = GraphApp.prototype._finalizeDirectWorkspaceOpenAfterLoad;
  const _origStopLiveBoardBroadcast = GraphApp.prototype.stopLiveBoardBroadcast;
  const _origOpenSmartNoteViewer = GraphApp.prototype.openSmartNoteViewer;
  const _origSyncSmartViewerHeaderControls = GraphApp.prototype._syncSmartViewerHeaderControls;
  const _origSyncViewerEntryGateUI = GraphApp.prototype._syncViewerEntryGateUI;
  const _origSyncSmartViewerPromoBannerUI = GraphApp.prototype.syncSmartViewerPromoBannerUI;
  const _origShowAudioLectureEndingOverlay = GraphApp.prototype.showAudioLectureEndingOverlay;
  const _origHideAudioLectureEndingOverlay = GraphApp.prototype.hideAudioLectureEndingOverlay;
  const _origReturnToSmartViewerFromStudentVideo = GraphApp.prototype.returnToSmartViewerFromStudentVideo;
  const _origCreateCloudSharePackage = GraphApp.prototype.createCloudSharePackage;
  const _origIssueOrSyncRefPlaylistShareLink = GraphApp.prototype._issueOrSyncRefPlaylistShareLink;
  const _origApplySmartViewerTransform = GraphApp.prototype._applySmartViewerTransform;
  const _origSwitchSmartViewerSlide = GraphApp.prototype.switchSmartViewerSlide;
  const _origExitSmartNoteViewerToEditMode = GraphApp.prototype.exitSmartNoteViewerToEditMode;
  const _origOpenNoteViewerFromEndingOverlay = GraphApp.prototype.openNoteViewerFromEndingOverlay;
  const _origCalcSmartViewerFitSize = GraphApp.prototype._calcSmartViewerFitSize;
  const _origToggleSmartViewerImmersiveMode = GraphApp.prototype.toggleSmartViewerImmersiveMode;
  const _origSetSmartViewerZoom = GraphApp.prototype.setSmartViewerZoom;
  const _origCaptureAudioWorkspaceKeyframe = GraphApp.prototype._captureAudioWorkspaceKeyframe;
  const _origApplyAudioWorkspaceKeyframe = GraphApp.prototype._applyAudioWorkspaceKeyframe;
  const _origApplyAudioTimelineStateAt = GraphApp.prototype._applyAudioTimelineStateAt;

  const PENCHAT_COLLAB_AUTO_COLORS = ['#dc2626', '#2563eb', '#059669', '#7c3aed'];

  const _desc = Object.getOwnPropertyDescriptors(class PenchatStudioMixin {

    initPenchatStudio() {
      if (this._penchatInitialized) return;
      this._penchatInitialized = true;
      this._isPenchatMode = true;
      this._isPenchatSwipeMode = false;
      this._isPenchatPanMode = false;
      this._lastPenchatInkTool = 'pen';
      this._isPenchatClutchHeld = false;
      this._penchatClutchPointerIds = new Set();
      this._penchatLastFitDirty = false;
      this._penchatLastCanFitWidth = null;
      this._penchatLastZoomPctText = '';
      this._penchatIsWidthFitted = false;
      this._penchatSharedZoom = 1.0;
      this._penchatSharedWidthFit = false;
      this._lastPenchatChromeBottomPx = null;
      this._lastPenchatChromeLeftPx = 0;
      this._isPenchatLandscapeLayout = null;
      this._isPenchatFloatingStudio = null;
      this._penchatBlankBoardStarted = false;
      this._penchatManualThumbPref = null;
      this._penchatPdfScope = 'all';
      this._penchatHighlightAudioHotspots = false;
      this._oneTakeSession = null;
      this._penchatPreIssuedShortId = '';
      this._activeSharedShortId = '';
      this._lastPenchatBoardShareMeta = null;
      this._penchatShareStatsCache = new Map();
      this._pcFinishHubState = null;
      this._pcFinishHubDragPos = null;
      this._pcBoardSessionId = 'pcb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
      this._pcAutoSavedVaultItemId = '';
      this._pcLastAutoSavedSig = '';
      this._pcImportedDocTitleHint = '';
      this._migrateLegacyOwnerSecretsToLocalBoards();

      // 구형 Graphly 좌·우측 툴바 아이콘 숨김 설정(graphly_hidden_toolbar_tools_v1) 간섭 차단
      this.userHiddenToolbarTools = [];
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.removeAttribute('data-hidden-tools');
        document.documentElement.classList.remove('help-icon-hidden');
      }
      if (typeof this.closeToolbarIconsModal === 'function') {
        this.closeToolbarIconsModal();
      }

      this._injectPenchatDOM();
      this._enhancePenchatMiniRemoteAndInkBar();
      this._injectPenchatViewerTapToHearDOM();
      this._syncPenchatChromeTopVar();
      this._bindPenchatEvents();
      this._initPenchatPwaInstallController();
      this._bindPenchatCanvasSwipeAndGuideDismiss();

      // 공유 뷰어(?s=...) 또는 실시간 시청자(?live=...) 링크로 진입한 경우 초기 보드 리셋 생략
      const isSharedViewerBoot = Boolean(
        document.documentElement.classList.contains('shared-viewer-booting') ||
        this._isStudentLiveViewerActive ||
        (typeof this._isSharedUrlViewActive === 'function' && this._isSharedUrlViewActive())
      );

      if (!isSharedViewerBoot) {
        if (this.currentThemeKey === 'chalkboard' && typeof this.setCanvasTheme === 'function') {
          this.setCanvasTheme('white_paper', false);
        }
        if (!this.isGraphCovered && typeof this.enterBoardMode === 'function') {
          this.enterBoardMode();
        }
        this.isGraphCovered = true;
        this.showAxes = false;
        if (typeof this.updateAxesUI === 'function') this.updateAxesUI();
        if (!this.isInkMode && typeof this.toggleInkMode === 'function') {
          this.toggleInkMode(true);
        }
        // Penchat 일렬 필기바(#inkFloatingToolbar)는 하단(bottom) 가로 전용으로 고정 (기존 좌·우 세로 저장값 자동 복귀)
        this.setInkDockPosition('bottom', false, true);
        this.setActiveInkTool('pen');
        this._applyPenchatInkColor(PENCHAT_DEFAULT_COLOR);
        this._schedulePenchatBootUnreadReplyCheck();

        // PC / 태블릿 가로 플로팅 스튜디오 첫 진입 시 그래플리 미니 리모컨을 기본 필기 컨트롤러로 활성화
        if (this._detectPenchatFloatingStudioMode()) {
          let firstBoot = true;
          try {
            firstBoot = !window.localStorage.getItem('penchat_pill_boot_v1');
            if (firstBoot) window.localStorage.setItem('penchat_pill_boot_v1', '1');
          } catch (_) { }
          if (firstBoot) {
            if (this.pillModules && typeof this.pillModules === 'object') {
              this.pillModules.tools = true;
              this.pillModules.shapes = false;
              this.pillModules.zoom = true;
              this.pillModules.color = true;
              this.pillModules.extra = false;
            }
            this.pillRemotePos = null;
            if (typeof this.switchToQuickPillRemote === 'function') {
              this.switchToQuickPillRemote({ silentToast: true });
            }
          } else if (this.isBottomInkBarHidden && !this.isQuickPillRemoteOpen) {
            if (this.preferredInkUiMode === 'bar' && typeof this.switchToFullInkToolbar === 'function') {
              this.switchToFullInkToolbar({ silentToast: true });
            } else if (typeof this.switchToQuickPillRemote === 'function') {
              this.switchToQuickPillRemote({ silentToast: true });
            }
          }
        }
      }

      this._relayoutCanvasForPenchatChrome();
      requestAnimationFrame(() => {
        this.syncPenchatTopBarState();
        this.refreshPenchatThumbnails();
        this.syncPenchatEmptyGuideUI();
        this._relayoutCanvasForPenchatChrome();
      });
    }

    render() {
      const res = _origRender.apply(this, arguments);
      if (this._isPenchatMode) {
        this.syncPenchatClutchViewportUI();
      }
      return res;
    }

    // =========================================================================
    // 0. 전 기기(폰 세로/가로 · 패드 세로/가로 · PC 와이드창) 실시간 가로·세로 변신 & 100% Full-Fit 스테이지 엔진
    // =========================================================================
    _detectPenchatLandscapeMode() {
      if (typeof window === 'undefined') return false;
      const vw = Math.max(240, window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 1024);
      const vh = Math.max(200, window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 768);
      return Boolean(vw > vh && vw >= 620);
    }

    _detectPenchatFloatingStudioMode() {
      if (typeof window === 'undefined') return false;
      const vw = Math.max(240, window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 1024);
      const vh = Math.max(200, window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 768);
      return Boolean(vw > vh && vw >= 720 && vh >= 480);
    }

    _syncPenchatOrientationLayout() {
      if (typeof document === 'undefined' || !document.body) return false;
      const isLandscape = this._detectPenchatLandscapeMode();
      const isFloatingStudio = this._detectPenchatFloatingStudioMode();
      if (this._isPenchatLandscapeLayout === isLandscape && this._isPenchatFloatingStudio === isFloatingStudio) {
        return false;
      }
      this._isPenchatLandscapeLayout = isLandscape;
      this._isPenchatFloatingStudio = isFloatingStudio;
      document.body.classList.toggle('pc-layout-landscape', isLandscape);
      document.body.classList.toggle('pc-studio-floating', isFloatingStudio);

      const inkScroll = document.getElementById('pcInkScrollWrap');
      const thumbToggle = document.getElementById('btnPcThumbToggle');
      const thumbBar = document.getElementById('penchatThumbBar');
      const centerSlot = document.getElementById('pcActionCenterSlot');
      const topRight = document.getElementById('pcTopRightGroup');
      const inkBarRow2 = document.getElementById('pcInkBarRow2');
      const topChrome = document.getElementById('penchatTopChrome');

      if (isLandscape) {
        if (!isFloatingStudio && centerSlot && inkScroll && inkScroll.parentElement !== centerSlot) {
          centerSlot.appendChild(inkScroll);
        }
        if (topRight && thumbToggle && thumbToggle.parentElement !== topRight) {
          topRight.insertBefore(thumbToggle, topRight.firstChild);
        }
        if (topChrome && thumbBar && thumbBar.parentElement === topChrome) {
          topChrome.insertAdjacentElement('afterend', thumbBar);
        }
        if (thumbToggle) {
          thumbToggle.title = '좌측 페이지 슬라이드바 접기/펼치기';
        }
      } else {
        if (inkBarRow2 && inkScroll && inkScroll.parentElement !== inkBarRow2) {
          inkBarRow2.insertBefore(inkScroll, inkBarRow2.firstChild);
        }
        if (inkBarRow2 && thumbToggle && thumbToggle.parentElement !== inkBarRow2) {
          inkBarRow2.appendChild(thumbToggle);
        }
        if (topChrome && thumbBar && thumbBar.parentElement !== topChrome) {
          topChrome.appendChild(thumbBar);
        }
        if (thumbToggle) {
          thumbToggle.title = '상단 페이지 슬라이드바 펼치기/접기';
        }
      }

      if (isFloatingStudio && !this._isAudioReplayActive && !this.isStudentAudioVideoOnlyMode && !this._isStudentLiveViewerActive) {
        if (this.isBottomInkBarHidden && !this.isQuickPillRemoteOpen) {
          if (this.preferredInkUiMode === 'bar' && typeof this.switchToFullInkToolbar === 'function') {
            this.switchToFullInkToolbar({ silentToast: true });
          } else if (typeof this.switchToQuickPillRemote === 'function') {
            this.switchToQuickPillRemote({ silentToast: true });
          }
        } else if (typeof this.syncInkUiVisibility === 'function') {
          this.syncInkUiVisibility({ clampPillPosition: true });
        }
      }
      return true;
    }

    _syncPenchatChromeTopVar() {
      if (typeof document === 'undefined' || typeof window === 'undefined') return 0;
      this._syncPenchatOrientationLayout();

      const chromeEl = document.getElementById('penchatTopChrome');
      if (!chromeEl) return 0;
      const cs = window.getComputedStyle(chromeEl);
      if (cs && cs.display === 'none') return 0;

      let exactTop = 0;
      if (this._isPenchatFloatingStudio) {
        exactTop = 0;
      } else {
        const rect = chromeEl.getBoundingClientRect();
        exactTop = Math.round(rect ? rect.bottom : 0);
      }

      if ((this._isPenchatFloatingStudio || exactTop > 20) && this._lastPenchatChromeBottomPx !== exactTop) {
        this._lastPenchatChromeBottomPx = exactTop;
        document.documentElement.style.setProperty('--pc-effective-top', `${exactTop}px`);
        if (document.body) {
          document.body.style.setProperty('--pc-effective-top', `${exactTop}px`);
        }
      }

      let exactLeft = 0;
      if (this._isPenchatLandscapeLayout && document.body && document.body.classList.contains('pc-thumbs-open')) {
        const tbEl = document.getElementById('penchatThumbBar');
        if (tbEl) {
          const tbCs = window.getComputedStyle(tbEl);
          if (!tbCs || tbCs.display !== 'none') {
            const tbRect = tbEl.getBoundingClientRect();
            exactLeft = Math.max(0, Math.round(tbRect ? tbRect.right : 0));
          }
        }
      }
      if (this._lastPenchatChromeLeftPx !== exactLeft) {
        this._lastPenchatChromeLeftPx = exactLeft;
        document.documentElement.style.setProperty('--pc-effective-left', `${exactLeft}px`);
        if (document.body) {
          document.body.style.setProperty('--pc-effective-left', `${exactLeft}px`);
        }
        if (this._isPenchatFloatingStudio && this.isQuickPillRemoteOpen && typeof this._applyPillRemotePositionToDom === 'function') {
          requestAnimationFrame(() => this._applyPillRemotePositionToDom());
        }
      }
      return exactTop;
    }

    _getPenchatLiveStageViewportSize(fallbackW = 0, fallbackH = 0) {
      let cw = 0;
      let ch = 0;
      if (this.canvas && this.canvas.parentElement && typeof this.canvas.parentElement.getBoundingClientRect === 'function') {
        const r = this.canvas.parentElement.getBoundingClientRect();
        cw = Math.round(r.width || 0);
        ch = Math.round(r.height || 0);
      }
      const leftOffset = this._lastPenchatChromeLeftPx || 0;
      const sw = Math.max(200, cw || Number(fallbackW) || this.screenWidth || ((typeof window !== 'undefined' ? window.innerWidth : 1024) - leftOffset) || 1024);
      const topOffset = (typeof this._lastPenchatChromeBottomPx === 'number')
        ? this._lastPenchatChromeBottomPx
        : (this._isPenchatFloatingStudio ? 0 : (this._isPenchatLandscapeLayout ? 46 : 90));
      const sh = Math.max(140, ch || Number(fallbackH) || this.screenHeight || ((typeof window !== 'undefined' ? window.innerHeight : 800) - topOffset) || 680);
      return { sw, sh };
    }

    _getPenchatStageViewportPadding(sw, sh) {
      const minSide = Math.min(sw, sh);
      if (minSide <= 480) {
        return { padX: 4, padY: 4 };
      }
      if (minSide <= 960) {
        return { padX: 12, padY: 10 };
      }
      return { padX: 20, padY: 14 };
    }

    _calcPenchatContainFitMetrics(pbd, explicitSw = 0, explicitSh = 0) {
      const { sw, sh } = (explicitSw > 100 && explicitSh > 100)
        ? { sw: Math.round(explicitSw), sh: Math.round(explicitSh) }
        : this._getPenchatLiveStageViewportSize(explicitSw, explicitSh);
      const { padX, padY } = this._getPenchatStageViewportPadding(sw, sh);
      const aspect = (pbd && pbd.mathW > 0 && pbd.mathH > 0)
        ? (pbd.mathH / pbd.mathW)
        : ((pbd && typeof pbd.aspect === 'number' && pbd.aspect > 0) ? pbd.aspect : 0.75);

      const availW = Math.max(100, sw - padX * 2);
      let topPad = padY;
      let bottomPad = padY;
      if (this._isPenchatFloatingStudio) {
        // 기본 필기바가 하단에 도킹되어 있을 때 문서 하단 여백 자동 확보
        if (!this.isQuickPillRemoteOpen && !this.isBottomInkBarHidden && (this.inkDockPosition || 'bottom') === 'bottom') {
          bottomPad = Math.max(bottomPad, 72);
        }
        // 좌·우 상단 아일랜드 사이(sw - 500)에 쏙 들어오는 세로형 문서는 천장 끝(14px)까지 100% 활용하고,
        // 화면 전체로 넓은 16:9 가로 이미지만 상단 아일랜드(58px) 아래로 안전 배치!
        const tentativeH = Math.max(90, sh - topPad - bottomPad);
        const tentativeW = Math.min(availW, tentativeH / Math.max(0.05, aspect));
        if (tentativeW > Math.max(260, sw - 500)) {
          topPad = Math.max(topPad, 58);
        }
      }
      const availH = Math.max(90, sh - topPad - bottomPad);

      let fitW = availW;
      let fitH = fitW * aspect;
      if (fitH > availH) {
        fitH = availH;
        fitW = fitH / Math.max(0.05, aspect);
      }

      const mathW = (pbd && pbd.mathW > 0) ? pbd.mathW : 10;
      const unitScale100 = fitW / Math.max(1e-4, mathW);
      const fitYSpan = (sh / 2) / Math.max(1e-4, unitScale100);
      const cx = (pbd && typeof pbd.centerX === 'number') ? pbd.centerX : 0;
      const cy = (pbd && typeof pbd.centerY === 'number') ? pbd.centerY : 0;
      const verticalBiasPx = (topPad - bottomPad) * 0.5;
      const homePanX = -cx * unitScale100;
      const homePanY = cy * unitScale100 + verticalBiasPx;
      const canOfferWidthFit = Boolean(pbd && fitW < availW * 0.72 && aspect > 0.85 && sw > sh * 0.98);

      return {
        sw,
        sh,
        padX,
        padY: topPad,
        availW,
        availH,
        aspect,
        fitW,
        fitH,
        unitScale100,
        fitYSpan,
        homePanX,
        homePanY,
        canOfferWidthFit
      };
    }

    _fitPdfBoardToCurrentViewport(options = null) {
      if (!this._isPenchatMode) {
        return _origFitPdfBoardToViewport ? _origFitPdfBoardToViewport.call(this, options) : false;
      }
      const pbd = this.pdfPageBoardData;
      if (!this.isGraphCovered || !pbd || !(pbd.mathW > 0) || !(pbd.mathH > 0)) return false;
      if (
        this._isCapturingExportSnapshots ||
        this._isRenderingViewerCompositeTile ||
        this._isRenderingGraphSnapshot ||
        this.isStudentAudioVideoOnlyMode ||
        this._isAudioReplayActive ||
        (typeof this._isFixedReplayStageActive === 'function' && this._isFixedReplayStageActive()) ||
        (typeof this._isSmartNoteViewerOverlayOpen === 'function' && this._isSmartNoteViewerOverlayOpen())
      ) {
        return false;
      }

      const forceResetFit = Boolean(options && options.forceResetFit);
      const mode = (options && options.mode) ? String(options.mode) : '';
      const m = this._calcPenchatContainFitMetrics(pbd);
      const curYSpan = Math.max(0.05, Number(this.ySpan) || Number(pbd.baseYSpan) || 8.4);
      const prevW = Math.max(200, Number((options && options.prevW) || pbd._fittedStageW || this._restoredAuthorStageW || m.sw));
      const prevH = Math.max(140, Number((options && options.prevH) || pbd._fittedStageH || this._restoredAuthorStageH || m.sh));

      if (typeof this._stampPdfBoardStrokeUnitScales === 'function') {
        this._stampPdfBoardStrokeUnitScales(this.inkStrokes, prevH, curYSpan);
      }

      const prevZoom = Math.max(0.5, Math.min(3.5, Number(this.zoomLevel) || 1.0));
      const oldUnitScale100 = (prevH / 2) / curYSpan;
      const oldUnitScale = oldUnitScale100 * prevZoom;
      const prevPanX = Number(this.panX) || 0;
      const prevPanY = Number(this.panY) || 0;
      const prevHomePanX = -(pbd.centerX || 0) * oldUnitScale100;
      const prevHomePanY = (pbd.centerY || 0) * oldUnitScale100;
      const wasAtHomeCenter = (
        Math.abs(prevZoom - 1.0) <= 0.035 &&
        Math.hypot(prevPanX - prevHomePanX, prevPanY - prevHomePanY) <= 22
      );

      // 이미 현재 뷰포트 Full-Fit 기준과 일치하고 리셋 요청이 아닌 경우 불필요한 재계산 생략
      const ySpanDiffRatio = Math.abs(curYSpan - m.fitYSpan) / Math.max(0.05, m.fitYSpan);
      if (!forceResetFit && mode !== 'load' && mode !== 'enter_edit' && ySpanDiffRatio <= 0.008) {
        if (typeof this._setPdfBoardFittedStageMeta === 'function') {
          this._setPdfBoardFittedStageMeta(pbd, m.sw, m.sh);
        }
        return false;
      }

      this.ySpan = m.fitYSpan;
      pbd.baseYSpan = m.fitYSpan;

      if (forceResetFit || mode === 'load' || mode === 'enter_edit' || wasAtHomeCenter) {
        this._penchatIsWidthFitted = false;
        this.setZoomLevel(1.0);
        this.panX = m.homePanX;
        this.panY = m.homePanY;
      } else if (mode === 'history') {
        // Undo / Redo 중에는 사용자가 확대한 배율·시야 중심을 0px 흔들림 없이 그대로 유지
        const focusMX = -prevPanX / Math.max(1e-4, oldUnitScale);
        const focusMY = prevPanY / Math.max(1e-4, oldUnitScale);
        const preservedZoom = Math.max(0.75, Math.min(3.5, oldUnitScale / Math.max(1e-4, m.unitScale100)));
        if (Math.abs(preservedZoom - 1.0) <= 0.025 && Math.hypot(prevPanX - prevHomePanX, prevPanY - prevHomePanY) <= 22) {
          this.setZoomLevel(1.0);
          this.panX = m.homePanX;
          this.panY = m.homePanY;
        } else {
          this.setZoomLevel(preservedZoom);
          const effScale = m.unitScale100 * this.zoomLevel;
          this.panX = -focusMX * effScale;
          this.panY = focusMY * effScale;
        }
      } else if (this._penchatIsWidthFitted && m.canOfferWidthFit) {
        this._applyPenchatWidthFitCamera(pbd, m);
      } else {
        // 확대 상태에서 창 크기 변경/회전 시 보고 있던 문서 지점(focusMX, focusMY) 보존
        const focusMX = -prevPanX / Math.max(1e-4, oldUnitScale);
        const focusMY = prevPanY / Math.max(1e-4, oldUnitScale);
        const clampedZoom = Math.max(0.75, Math.min(3.5, prevZoom));
        this.setZoomLevel(clampedZoom);
        const newUnitScale = m.unitScale100 * this.zoomLevel;
        const cx = pbd.centerX || 0;
        const cy = pbd.centerY || 0;
        const halfW = pbd.mathW * 0.5;
        const halfH = pbd.mathH * 0.5;
        const safeMX = Math.max(cx - halfW, Math.min(cx + halfW, focusMX));
        const safeMY = Math.max(cy - halfH, Math.min(cy + halfH, focusMY));
        this.panX = -safeMX * newUnitScale;
        this.panY = safeMY * newUnitScale;
      }

      if (typeof this._setPdfBoardFittedStageMeta === 'function') {
        this._setPdfBoardFittedStageMeta(pbd, m.sw, m.sh);
      }
      this._restoredAuthorStageW = m.sw;
      this._restoredAuthorStageH = m.sh;
      if (typeof this._invalidatePdfBoardHiResTile === 'function') {
        this._invalidatePdfBoardHiResTile(true);
      }
      this._inkBakeDirty = true;
      if (typeof this.clearInkCache === 'function') {
        this.clearInkCache();
      }
      this.syncPenchatClutchViewportUI();
      return true;
    }

    _resetPdfBoardViewToTopFit() {
      if (!this._isPenchatMode) {
        return _origResetPdfBoardTopFit ? _origResetPdfBoardTopFit.call(this) : false;
      }
      return this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
    }

    _syncPdfBoardResolvedAspectIfNeeded(pbd, resolvedCv) {
      const changed = _origSyncPdfBoardAspect ? _origSyncPdfBoardAspect.call(this, pbd, resolvedCv) : false;
      if (changed && this._isPenchatMode && pbd === this.pdfPageBoardData && this.isGraphCovered) {
        if (this._hasPenchatCustomSharedZoom() && typeof this._pcApplySharedZoomOnSlideLoad === 'function') {
          const activeSl = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
            ? this.lessonPlaylistSlides[this.lessonPlaylistIndex]
            : null;
          this._pcApplySharedZoomOnSlideLoad(activeSl);
        } else {
          this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
        }
      }
      return changed;
    }

    _isPenchatLiveAuthorCameraActive(allowDuringSlideDeserialize = false) {
      if (!this._isPenchatMode || !this.isGraphCovered) return false;
      if (!allowDuringSlideDeserialize && this._isDeserializingSlide) return false;
      if (
        this._isBuildingBatchCropSlide ||
        this.isHistoryProcessing ||
        this._isRestoringWorkspaceSnapshot ||
        this._isCapturingExportSnapshots ||
        this._isRenderingViewerCompositeTile ||
        this._isRenderingGraphSnapshot ||
        this.isStudentAudioVideoOnlyMode ||
        this._isAudioReplayActive ||
        this._isStudentLiveViewerActive ||
        this._isApplyingAudioTimelineState ||
        (typeof this._isFixedReplayStageActive === 'function' && this._isFixedReplayStageActive()) ||
        (typeof this._isSmartNoteViewerOverlayOpen === 'function' && this._isSmartNoteViewerOverlayOpen()) ||
        (typeof document !== 'undefined' && document.body && document.body.classList.contains('viewer-graph-touch-mode'))
      ) {
        return false;
      }
      return true;
    }

    _hasPenchatCustomSharedZoom() {
      return Boolean(
        this._penchatSharedWidthFit ||
        Math.abs((Number(this._penchatSharedZoom) || 1.0) - 1.0) > 0.02
      );
    }

    _recordPenchatUserZoom(zoomVal, isWidthFit = false) {
      if (!this._isPenchatLiveAuthorCameraActive(false)) return;
      const clamped = Math.max(0.75, Math.min(3.5, Math.round((Number(zoomVal) || 1.0) * 100) / 100));
      this._penchatSharedZoom = clamped;
      this._penchatSharedWidthFit = Boolean(isWidthFit);
      if (!isWidthFit) {
        this._penchatIsWidthFitted = false;
      }
    }

    _resetPenchatSharedZoomState(clearSlideViews = true) {
      this._penchatSharedZoom = 1.0;
      this._penchatSharedWidthFit = false;
      this._penchatIsWidthFitted = false;
      if (clearSlideViews && Array.isArray(this.lessonPlaylistSlides)) {
        this.lessonPlaylistSlides.forEach((sl) => {
          if (sl && sl._pcSavedView) {
            sl._pcSavedView = null;
          }
        });
      }
    }

    _pcAttachSavedViewToSlide(slideObj, viewMeta) {
      if (!slideObj || typeof slideObj !== 'object') return;
      try {
        Object.defineProperty(slideObj, '_pcSavedView', {
          value: viewMeta || null,
          writable: true,
          configurable: true,
          enumerable: false
        });
      } catch (_) {
        slideObj._pcSavedView = viewMeta || null;
      }
    }

    _pcCaptureSlideCameraView(slideObj) {
      if (!slideObj || !this._isPenchatLiveAuthorCameraActive(false)) return null;
      let viewMeta = null;
      if (this.pdfPageBoardData && this.pdfPageBoardData.mathW > 0 && this.pdfPageBoardData.mathH > 0) {
        const m = this._calcPenchatContainFitMetrics(this.pdfPageBoardData);
        const curZ = Math.max(0.75, Math.min(3.5, Number(this.zoomLevel) || 1.0));
        const curYSpan = Math.max(0.05, Number(this.ySpan) || m.fitYSpan);
        const curUnitScale = ((m.sh / 2) / curYSpan) * curZ;
        const focusMX = -(Number(this.panX) || 0) / Math.max(1e-4, curUnitScale);
        const focusMY = (Number(this.panY) || 0) / Math.max(1e-4, curUnitScale);
        viewMeta = {
          kind: 'pdf',
          zoom: curZ,
          widthFit: Boolean(this._penchatIsWidthFitted),
          focusMX,
          focusMY
        };
      } else {
        viewMeta = {
          kind: 'board',
          zoom: Math.max(1.0, Math.min(3.5, Number(this.boardZoom) || 1.0)),
          boardPanX: Number(this.boardPanX) || 0,
          boardPanY: Number(this.boardPanY) || 0,
          boardZoomOffsetX: Number(this.boardZoomOffsetX) || 0,
          boardZoomOffsetY: Number(this.boardZoomOffsetY) || 0
        };
      }
      this._pcAttachSavedViewToSlide(slideObj, viewMeta);
      return viewMeta;
    }

    _pcApplySharedZoomOnSlideLoad(slideData) {
      if (!this._isPenchatLiveAuthorCameraActive(true)) return false;
      const sharedZ = Math.max(0.75, Math.min(3.5, Number(this._penchatSharedZoom) || 1.0));
      const sharedWF = Boolean(this._penchatSharedWidthFit);
      const saved = (slideData && slideData._pcSavedView) ? slideData._pcSavedView : null;

      if (this.pdfPageBoardData && this.pdfPageBoardData.mathW > 0 && this.pdfPageBoardData.mathH > 0) {
        const pbd = this.pdfPageBoardData;
        const m = this._calcPenchatContainFitMetrics(pbd);
        this.ySpan = m.fitYSpan;
        pbd.baseYSpan = m.fitYSpan;
        const cx = pbd.centerX || 0;
        const cy = pbd.centerY || 0;
        const halfW = pbd.mathW * 0.5;
        const halfH = pbd.mathH * 0.5;

        if (sharedWF && m.canOfferWidthFit) {
          this._applyPenchatWidthFitCamera(pbd, m);
          if (saved && saved.kind === 'pdf' && saved.widthFit && Number.isFinite(saved.focusMX) && Number.isFinite(saved.focusMY)) {
            const effScale = m.unitScale100 * this.zoomLevel;
            const safeMX = Math.max(cx - halfW, Math.min(cx + halfW, saved.focusMX));
            const safeMY = Math.max(cy - halfH, Math.min(cy + halfH, saved.focusMY));
            this.panX = -safeMX * effScale;
            this.panY = safeMY * effScale;
          }
        } else if (Math.abs(sharedZ - 1.0) <= 0.02 && !sharedWF) {
          this._penchatIsWidthFitted = false;
          this.setZoomLevel(1.0);
          if (saved && saved.kind === 'pdf' && Math.abs((saved.zoom || 1.0) - 1.0) <= 0.02 && Number.isFinite(saved.focusMX) && Number.isFinite(saved.focusMY)) {
            const safeMX = Math.max(cx - halfW, Math.min(cx + halfW, saved.focusMX));
            const safeMY = Math.max(cy - halfH, Math.min(cy + halfH, saved.focusMY));
            this.panX = -safeMX * m.unitScale100;
            this.panY = safeMY * m.unitScale100;
          } else {
            this.panX = m.homePanX;
            this.panY = m.homePanY;
          }
        } else {
          this._penchatIsWidthFitted = false;
          this.setZoomLevel(sharedZ);
          const effScale = m.unitScale100 * this.zoomLevel;
          if (saved && saved.kind === 'pdf' && Number.isFinite(saved.focusMX) && Number.isFinite(saved.focusMY)) {
            const safeMX = Math.max(cx - halfW, Math.min(cx + halfW, saved.focusMX));
            const safeMY = Math.max(cy - halfH, Math.min(cy + halfH, saved.focusMY));
            this.panX = -safeMX * effScale;
            this.panY = safeMY * effScale;
          } else {
            // 확대 상태로 새 페이지를 처음 열 때는 가로 중앙 + 문서 상단부터 깔끔하게 정렬
            this.panX = -cx * effScale;
            const docH = pbd.mathH * effScale;
            if (docH > m.availH + 4) {
              const topPad = Math.max(10, m.padY + 2);
              const pageTopMY = cy + halfH;
              this.panY = topPad - (m.sh / 2) + pageTopMY * effScale;
            } else {
              const verticalBiasPx = (m.homePanY - cy * m.unitScale100);
              this.panY = cy * effScale + verticalBiasPx;
            }
          }
        }

        if (typeof this._setPdfBoardFittedStageMeta === 'function') {
          this._setPdfBoardFittedStageMeta(pbd, m.sw, m.sh);
        }
        this._restoredAuthorStageW = m.sw;
        this._restoredAuthorStageH = m.sh;
        if (typeof this._invalidatePdfBoardHiResTile === 'function') {
          this._invalidatePdfBoardHiResTile(true);
        }
        this._inkBakeDirty = true;
        this.syncPenchatClutchViewportUI();
        return true;
      }

      // 빈 페이지(칠판 보드): 공통 배율(>= 100%) 연동
      const targetBZ = Math.max(1.0, Math.min(3.5, sharedZ));
      if (saved && saved.kind === 'board' && Math.abs((saved.zoom || 1.0) - targetBZ) <= 0.02) {
        this.boardZoom = targetBZ;
        this.boardPanX = saved.boardPanX || 0;
        this.boardPanY = saved.boardPanY || 0;
        this.boardZoomOffsetX = saved.boardZoomOffsetX || 0;
        this.boardZoomOffsetY = saved.boardZoomOffsetY || 0;
      } else {
        this.boardPanX = 0;
        this.boardPanY = 0;
        this.boardZoom = 1.0;
        this.boardZoomOffsetX = 0;
        this.boardZoomOffsetY = 0;
        if (targetBZ > 1.005 && typeof this.setBoardZoom === 'function') {
          this.setBoardZoom(targetBZ);
        }
      }
      this._inkBakeDirty = true;
      this.syncPenchatClutchViewportUI();
      return true;
    }

    _applyPenchatWidthFitCamera(pbd, metrics = null) {
      if (!pbd || !(pbd.mathW > 0) || !(pbd.mathH > 0)) return;
      const m = metrics || this._calcPenchatContainFitMetrics(pbd);
      const targetW = Math.min(m.availW * 0.92, Math.max(720, Math.min(1120, m.sh * 1.24)));
      const targetZoom = Math.max(1.05, Math.min(3.5, targetW / Math.max(1, m.fitW)));
      this.ySpan = m.fitYSpan;
      pbd.baseYSpan = m.fitYSpan;
      this.setZoomLevel(targetZoom);
      const effScale = m.unitScale100 * this.zoomLevel;
      const topPad = Math.max(10, m.padY + 2);
      const pageTopMY = (pbd.centerY || 0) + pbd.mathH / 2;
      this.panX = -(pbd.centerX || 0) * effScale;
      this.panY = topPad - (m.sh / 2) + pageTopMY * effScale;
      this._penchatIsWidthFitted = true;
    }

    fitPenchatViewportWidth() {
      if (!this.isGraphCovered || !this.pdfPageBoardData) return;
      this._applyPenchatWidthFitCamera(this.pdfPageBoardData);
      this._recordPenchatUserZoom(this.zoomLevel, true);
      if (typeof this._invalidatePdfBoardHiResTile === 'function') {
        this._invalidatePdfBoardHiResTile(true);
      }
      this._inkBakeDirty = true;
      if (typeof this.clearInkCache === 'function') this.clearInkCache();
      this.render();
      this.syncPenchatClutchViewportUI();
    }

    syncPenchatClutchViewportUI() {
      let isOffCenter = false;
      let canFitWidth = false;
      let effZoom = 1.0;

      if (this.isGraphCovered && this.pdfPageBoardData && this.pdfPageBoardData.mathW > 0 && this.pdfPageBoardData.mathH > 0) {
        const m = this._calcPenchatContainFitMetrics(this.pdfPageBoardData);
        const ySpanDiff = Math.abs((this.ySpan || m.fitYSpan) - m.fitYSpan) / Math.max(0.05, m.fitYSpan);
        effZoom = Number(this.zoomLevel) || 1.0;
        isOffCenter = (
          Math.abs(effZoom - 1) > 0.025 ||
          ySpanDiff > 0.025 ||
          Math.abs((this.panX || 0) - m.homePanX) > 12 ||
          Math.abs((this.panY || 0) - m.homePanY) > 12
        );
        canFitWidth = Boolean(m.canOfferWidthFit && !this._penchatIsWidthFitted);
      } else {
        effZoom = (this.isGraphCovered && !this.pdfPageBoardData)
          ? (Number(this.boardZoom) || 1.0)
          : (Number(this.zoomLevel) || 1.0);
        isOffCenter = (
          Math.abs((this.zoomLevel || 1) - 1) > 0.025 ||
          Math.abs((this.boardZoom || 1) - 1) > 0.025 ||
          Math.abs(this.panX || 0) > 12 ||
          Math.abs(this.panY || 0) > 12 ||
          Math.abs(this.boardPanX || 0) > 12 ||
          Math.abs(this.boardPanY || 0) > 12
        );
      }

      const pctText = `${Math.round(effZoom * 100)}%`;
      if (this._penchatLastZoomPctText !== pctText || Boolean(this._penchatLastFitDirty) !== isOffCenter) {
        this._penchatLastZoomPctText = pctText;
        const btnPillReset = document.getElementById('btnPillZoomReset');
        if (btnPillReset) {
          btnPillReset.textContent = pctText;
          btnPillReset.classList.toggle('active', isOffCenter);
        }
        const btnBarReset = document.getElementById('btnInkZoomReset');
        if (btnBarReset) {
          btnBarReset.textContent = pctText;
          btnBarReset.classList.toggle('active', isOffCenter);
        }
      }

      if (Boolean(this._penchatLastFitDirty) !== isOffCenter) {
        this._penchatLastFitDirty = isOffCenter;
        const fitBtn = document.getElementById('btnPenchatResetFit');
        if (fitBtn) fitBtn.classList.toggle('is-visible', isOffCenter);
      }
      if (this._penchatLastCanFitWidth !== canFitWidth) {
        this._penchatLastCanFitWidth = canFitWidth;
        const widthBtn = document.getElementById('btnPenchatFitWidth');
        if (widthBtn) widthBtn.classList.toggle('is-visible', canFitWidth);
      }
    }

    resetPenchatViewportFit() {
      if (this._isPanInertiaActive && typeof this._stopPanInertia === 'function') {
        this._stopPanInertia(false);
      }
      this._resetPenchatSharedZoomState(true);
      this.boardPanX = 0;
      this.boardPanY = 0;
      this.boardZoom = 1.0;
      this.boardZoomOffsetX = 0;
      this.boardZoomOffsetY = 0;
      if (this.isGraphCovered && this.pdfPageBoardData && this.pdfPageBoardData.mathW > 0) {
        this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
      } else {
        this.panX = 0;
        this.panY = 0;
        if (typeof this.setZoomLevel === 'function') {
          this.setZoomLevel(1.0);
        } else {
          this.zoomLevel = 1.0;
          this.targetZoom = 1.0;
        }
      }
      this._inkBakeDirty = true;
      this.render();
      this.syncPenchatClutchViewportUI();
    }

    _relayoutCanvasForPenchatChrome() {
      try {
        const prevStageW = Math.round(this.screenWidth || 0);
        const prevStageH = Math.round(this.screenHeight || 0);
        this._syncPenchatChromeTopVar();
        if (typeof this.resizeCanvas === 'function') {
          this.resizeCanvas();
        }
        if (typeof this.updateCanvasRect === 'function') {
          this.updateCanvasRect();
        }
        if (this.isGraphCovered && this.pdfPageBoardData && typeof this._fitPdfBoardToCurrentViewport === 'function') {
          this._fitPdfBoardToCurrentViewport({ mode: 'resize', prevW: prevStageW || undefined, prevH: prevStageH || undefined });
        }
        if (typeof this._clampPenchatToggleDockPos === 'function') {
          this._clampPenchatToggleDockPos();
        }
        this.syncPenchatClutchViewportUI();
        if (typeof this.render === 'function') {
          this.render();
        }
        const nextStageW = Math.round(this.screenWidth || 0);
        const nextStageH = Math.round(this.screenHeight || 0);
        if (
          (Math.abs(nextStageW - prevStageW) > 1 || Math.abs(nextStageH - prevStageH) > 1) &&
          typeof this._isCapturingWorkspaceStream === 'function' &&
          this._isCapturingWorkspaceStream() &&
          typeof this._recordAudioWorkspaceStateIfNeeded === 'function'
        ) {
          this._recordAudioWorkspaceStateIfNeeded(true);
        }
      } catch (_) { }
    }

    setActiveInkTool(tool) {
      if (this._isPenchatMode && typeof document !== 'undefined' && document.body) {
        const isSelectPan = (tool === 'select');
        this._isPenchatPanMode = isSelectPan;
        document.body.classList.toggle('pc-pan-mode-active', isSelectPan);
        if (!isSelectPan) {
          this.isPanning = false;
          this.isBoardPanning = false;
          document.body.classList.remove('space-pan-dragging');
        }
        const dock = document.getElementById('penchatPanClutchDock');
        if (dock) dock.classList.toggle('is-pan-active', isSelectPan);
        const btn = document.getElementById('btnPenchatPanClutch');
        if (btn) btn.setAttribute('aria-pressed', isSelectPan ? 'true' : 'false');
        if (!isSelectPan && tool) {
          this._lastPenchatInkTool = tool;
          document.querySelectorAll('[data-pc-tool]').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-pc-tool') === tool);
          });
        } else if (isSelectPan) {
          document.querySelectorAll('[data-pc-tool]').forEach(b => b.classList.remove('active'));
        }
      }
      const res = _origSetActiveInkTool ? _origSetActiveInkTool.apply(this, arguments) : undefined;
      if (this._isPenchatMode && typeof this.updateInkCursor === 'function') {
        this.updateInkCursor();
      }
      return res;
    }

    setInkColor(color) {
      const res = _origSetInkColor ? _origSetInkColor.apply(this, arguments) : undefined;
      if (this._isPenchatMode && color) {
        const badge = document.getElementById('pcPenColorBadge');
        if (badge) badge.style.background = color;
        const toggleBadge = document.getElementById('pcToggleInkColorDot');
        if (toggleBadge) toggleBadge.style.background = color;
        document.querySelectorAll('.pc-color-dot').forEach(d => {
          d.classList.toggle('active', d.getAttribute('data-pc-color') === color);
        });
        if (this.activeInkTool === 'select' || this._isPenchatPanMode) {
          this.setActiveInkTool(this._lastPenchatInkTool || 'pen');
        }
      }
      return res;
    }

    setInkDockPosition(pos, showMsg = true, savePref = true) {
      if (this._isPenchatMode && !this._isAudioReplayActive && !this.isStudentAudioVideoOnlyMode) {
        const res = _origSetInkDockPosition
          ? _origSetInkDockPosition.call(this, 'bottom', false, savePref)
          : undefined;
        this._syncPenchatInkControllerModeChips();
        return res;
      }
      return _origSetInkDockPosition ? _origSetInkDockPosition.apply(this, arguments) : undefined;
    }

    syncInkUiVisibility(opts = {}) {
      if (this._isPenchatMode && !this._isAudioReplayActive && !this.isStudentAudioVideoOnlyMode) {
        if (this.inkDockPosition !== 'bottom') {
          this.inkDockPosition = 'bottom';
        }
        const dock = (typeof document !== 'undefined') ? document.getElementById('inkFloatingToolbar') : null;
        if (dock && dock.dataset.dockPos !== 'bottom') {
          dock.dataset.dockPos = 'bottom';
          dock.style.left = '';
          dock.style.right = '';
          dock.style.top = '';
          dock.style.bottom = '';
          dock.style.transform = '';
        }
        if (typeof document !== 'undefined' && document.body) {
          document.body.classList.remove('ink-bar-right-active');
        }
      }
      const res = _origSyncInkUiVisibility ? _origSyncInkUiVisibility.apply(this, arguments) : undefined;
      if (this._isPenchatMode) {
        this._syncPenchatInkControllerModeChips();
      }
      return res;
    }

    _syncPenchatInkControllerModeChips() {
      if (typeof document === 'undefined') return;
      const isPillActive = Boolean(
        this.isQuickPillRemoteOpen ||
        (this.isBottomInkBarHidden && this.preferredInkUiMode === 'pill')
      );
      document.querySelectorAll('#inkDockPositionGroup .pc-ink-ui-mode-chip').forEach(btn => {
        const mode = btn.dataset.inkUiMode;
        const active = (mode === 'pill') ? isPillActive : !isPillActive;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    _getPillRemoteSideMarginPx() {
      if (this._isPenchatMode) {
        return 14;
      }
      return _origGetPillSideMargin ? _origGetPillSideMargin.apply(this, arguments) : 58;
    }

    _getPillRemoteLeftInsetPx() {
      if (this._isPenchatMode) {
        return this._lastPenchatChromeLeftPx || 0;
      }
      return 0;
    }

    _getPenchatTopIslandZones(vw, effLeft) {
      if (!this._isPenchatFloatingStudio || typeof document === 'undefined') {
        return { leftZoneRight: 0, rightZoneLeft: vw };
      }
      const sig = `${vw}|${effLeft}|${Boolean(this.isAudioRecording)}|${Boolean(this.isLiveBroadcasting)}|${document.body && document.body.classList.contains('pc-empty-board-idle')}`;
      if (!this.isDraggingPillRemote || !this._pcTopIslandZoneCache || this._pcTopIslandZoneCache.sig !== sig) {
        const leftEl = document.querySelector('#penchatTopChrome .pc-top-left');
        const rightEl = document.querySelector('#penchatTopChrome .pc-top-right');
        const leftW = (leftEl && leftEl.offsetWidth > 20) ? leftEl.offsetWidth : 148;
        const rightW = (rightEl && rightEl.offsetWidth > 20) ? rightEl.offsetWidth : 216;
        this._pcTopIslandZoneCache = {
          sig,
          leftZoneRight: effLeft + 14 + leftW + 8,
          rightZoneLeft: vw - 14 - rightW - 8
        };
      }
      return this._pcTopIslandZoneCache;
    }

    _getPillRemoteMinTopPx(leftPx = null, pillW = 96, pillH = 220) {
      const topGuard = (typeof this._getIosTopGuardPx === 'function') ? this._getIosTopGuardPx() : 0;
      if (!this._isPenchatMode) {
        return 8 + topGuard;
      }
      const vw = Math.max(320, (typeof window !== 'undefined' && window.innerWidth) || 1440);
      const vh = Math.max(240, (typeof window !== 'undefined' && window.innerHeight) || 900);
      const effLeft = this._lastPenchatChromeLeftPx || 0;
      let desiredMinT = 12 + topGuard;
      if (this._isPenchatFloatingStudio && Number.isFinite(leftPx)) {
        const { leftZoneRight, rightZoneLeft } = this._getPenchatTopIslandZones(vw, effLeft);
        if (leftPx < leftZoneRight || (leftPx + pillW) > rightZoneLeft) {
          desiredMinT = 60 + topGuard;
        }
      }
      // 13인치 등 낮은 세로 화면에서 모든 모듈을 펼쳐 높이가 커진 경우 하단 잘림 방지를 최우선으로 상단 여백 허용
      return Math.min(desiredMinT, Math.max(10 + topGuard, vh - pillH - 10));
    }

    _resolvePillRemoteDomPx(pos = this.pillRemotePos, remoteEl = null) {
      if (!this._isPenchatMode || typeof _origResolvePillPx !== 'function') {
        return _origResolvePillPx ? _origResolvePillPx.apply(this, arguments) : { left: 16, top: 66 };
      }
      const el = remoteEl || (typeof document !== 'undefined' ? document.getElementById('quickPillRemote') : null);
      const vw = Math.max(320, (typeof window !== 'undefined' && window.innerWidth) || 1440);
      const vh = Math.max(240, (typeof window !== 'undefined' && window.innerHeight) || 900);
      const topGuard = (typeof this._getIosTopGuardPx === 'function') ? this._getIosTopGuardPx() : 0;
      const rect = (el && el.style.display !== 'none' && typeof el.getBoundingClientRect === 'function')
        ? el.getBoundingClientRect()
        : null;
      const pillW = Math.max(84, (rect && rect.width > 20 ? rect.width : 0) || (el && el.offsetWidth > 20 ? el.offsetWidth : 0) || 96);
      const pillH = Math.max(54, (rect && rect.height > 20 ? rect.height : 0) || (el && el.offsetHeight > 20 ? el.offsetHeight : 0) || 220);
      const effLeft = this._lastPenchatChromeLeftPx || 0;
      const minL = effLeft + 14;
      const maxL = Math.max(minL, vw - pillW - 14);

      const validPos = (typeof this._sanitizePillRemotePos === 'function') ? this._sanitizePillRemotePos(pos) : null;
      if (!validPos) {
        const defL = Math.round(Math.max(minL, vw - pillW - 16));
        const defMinT = this._getPillRemoteMinTopPx(defL, pillW, pillH);
        const defMaxT = Math.max(defMinT, vh - pillH - 10);
        return {
          left: defL,
          top: Math.round(Math.max(defMinT, Math.min(defMaxT, topGuard + 64)))
        };
      }
      const base = _origResolvePillPx.call(this, pos, remoteEl);
      const clampedL = Math.round(Math.max(minL, Math.min(maxL, base.left)));
      const minT = this._getPillRemoteMinTopPx(clampedL, pillW, pillH);
      const maxT = Math.max(minT, vh - pillH - 10);
      return {
        left: clampedL,
        top: Math.round(Math.max(minT, Math.min(maxT, base.top)))
      };
    }

    _enhancePenchatMiniRemoteAndInkBar() {
      // 1) 미니 리모컨(#quickPillRemote) 보강: 상시 [실행취소 | 다시실행] 행 + [− | 100% | +] 줌 + 우상단 [모듈 한 번에 접기/펼치기]
      const remote = document.getElementById('quickPillRemote');
      if (remote) {
        const primaryRow = document.getElementById('pillPrimaryDualRow');
        if (primaryRow && !document.getElementById('pillUndoRedoRow')) {
          const undoRow = document.createElement('div');
          undoRow.id = 'pillUndoRedoRow';
          undoRow.className = 'pill-remote-section';
          undoRow.innerHTML = `
            <div class="pill-remote-grid pill-undo-redo-grid">
              <button type="button" id="btnPillUndo" class="pill-remote-btn" title="실행 취소 (Ctrl+Z)">
                <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
              </button>
              <button type="button" id="btnPillRedo" class="pill-remote-btn" title="다시 실행 (Ctrl+Y)">
                <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
              </button>
            </div>
          `;
          primaryRow.insertAdjacentElement('afterend', undoRow);

          document.getElementById('btnPillUndo').onclick = (e) => {
            e.stopPropagation();
            if (typeof this.undo === 'function') this.undo();
            this.syncPenchatTopBarState();
            this.refreshPenchatThumbnails();
          };
          document.getElementById('btnPillRedo').onclick = (e) => {
            e.stopPropagation();
            if (typeof this.redo === 'function') this.redo();
            this.syncPenchatTopBarState();
            this.refreshPenchatThumbnails();
          };
        }

        const btnZoomOut = document.getElementById('btnPillZoomOut');
        const btnZoomIn = document.getElementById('btnPillZoomIn');
        if (btnZoomOut && btnZoomIn && !document.getElementById('btnPillZoomReset')) {
          const resetBtn = document.createElement('button');
          resetBtn.type = 'button';
          resetBtn.id = 'btnPillZoomReset';
          resetBtn.className = 'pill-remote-btn pill-zoom-btn pill-zoom-pct-btn';
          resetBtn.title = '클릭 시 100% 전체 맞춤 (재클릭 시 가로폭 맞춤)';
          resetBtn.textContent = '100%';
          resetBtn.onclick = (e) => {
            e.stopPropagation();
            if (!this._penchatLastFitDirty && this._penchatLastCanFitWidth) {
              this.fitPenchatViewportWidth();
            } else {
              this.resetPenchatViewportFit();
            }
          };
          btnZoomOut.insertAdjacentElement('afterend', resetBtn);
        }

        const btnPillToFullBar = document.getElementById('btnPillToFullBar');
        if (btnPillToFullBar) {
          btnPillToFullBar.title = '하단 필기바로 전환';
        }

        // 우상단 [✕ 닫기] 버튼을 [⌃ 모듈 한 번에 접기/펼치기]로 교체 (우측 아이콘바 없는 Penchat에서 리모컨 분실 원천 차단)
        const btnPillClose = document.getElementById('btnPillClose');
        if (btnPillClose) {
          btnPillClose.title = '모듈 한 번에 접기 / 펼치기';
          btnPillClose.innerHTML = '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
          btnPillClose.onclick = (e) => {
            e.stopPropagation();
            if (!this.pillModules) return;
            const isVisible = Boolean(this.isQuickPillRemoteOpen && this.isInkMode && remote.style.display !== 'none');
            const preRect = isVisible && typeof remote.getBoundingClientRect === 'function' ? remote.getBoundingClientRect() : null;
            const parsedL = parseFloat(remote.style.left);
            const parsedT = parseFloat(remote.style.top);
            const pinnedLeft = Number.isFinite(parsedL) ? parsedL : (preRect ? preRect.left : null);
            const pinnedTop = Number.isFinite(parsedT) ? parsedT : (preRect ? preRect.top : null);

            const anyOpen = Object.values(this.pillModules).some(Boolean);
            if (anyOpen) {
              this.pillModules.tools = false;
              this.pillModules.shapes = false;
              this.pillModules.zoom = false;
              this.pillModules.color = false;
              this.pillModules.extra = false;
            } else {
              this.pillModules.tools = true;
              this.pillModules.shapes = false;
              this.pillModules.zoom = true;
              this.pillModules.color = true;
              this.pillModules.extra = false;
            }
            if (typeof this.syncQuickPillRemoteUI === 'function') this.syncQuickPillRemoteUI();
            if (isVisible && Number.isFinite(pinnedLeft) && Number.isFinite(pinnedTop)) {
              const vw = Math.max(320, (typeof window !== 'undefined' && window.innerWidth) || 1440);
              const vh = Math.max(240, (typeof window !== 'undefined' && window.innerHeight) || 900);
              const postRect = typeof remote.getBoundingClientRect === 'function' ? remote.getBoundingClientRect() : null;
              const pillW = Math.max(84, (postRect && postRect.width > 20 ? postRect.width : 0) || (remote.offsetWidth > 20 ? remote.offsetWidth : 0) || 96);
              const pillH = Math.max(54, (postRect && postRect.height > 20 ? postRect.height : 0) || (remote.offsetHeight > 20 ? remote.offsetHeight : 0) || 220);
              const minL = this._getPillRemoteLeftInsetPx() + 14;
              const maxL = Math.max(minL, vw - pillW - 14);
              const nextL = Math.round(Math.max(minL, Math.min(maxL, pinnedLeft)));
              const minT = this._getPillRemoteMinTopPx(nextL, pillW, pillH);
              const maxT = Math.max(minT, vh - pillH - 10);
              const nextT = Math.round(Math.max(minT, Math.min(maxT, pinnedTop)));
              remote.style.transform = '';
              remote.style.left = `${nextL}px`;
              remote.style.top = `${nextT}px`;
              if (this.pillRemotePos && this.pillRemotePos.userPlaced && typeof this._computePillRemotePosFromPx === 'function') {
                this.pillRemotePos = this._computePillRemotePosFromPx(nextL, nextT, remote);
              }
            } else if (typeof this._applyPillRemotePositionToDom === 'function') {
              this._applyPillRemotePositionToDom(remote);
            }
            if (typeof this._saveQuickPillRemoteSettings === 'function') this._saveQuickPillRemoteSettings();
          };
        }
      }

      // 2) 기본 필기바(#inkFloatingToolbar) 보강: [실행취소 | 다시실행] + [100%] 줌 리셋
      const dock = document.getElementById('inkFloatingToolbar');
      if (dock) {
        const btnClearAll = document.getElementById('btnInkClearAll');
        if (btnClearAll && !document.getElementById('btnInkBarUndo')) {
          const btnBarUndo = document.createElement('button');
          btnBarUndo.type = 'button';
          btnBarUndo.id = 'btnInkBarUndo';
          btnBarUndo.className = 'ink-tool-btn';
          btnBarUndo.title = '실행 취소 (Ctrl+Z)';
          btnBarUndo.innerHTML = '<span class="ink-btn-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg></span>';
          btnBarUndo.onclick = (e) => {
            e.stopPropagation();
            if (typeof this.undo === 'function') this.undo();
            this.syncPenchatTopBarState();
            this.refreshPenchatThumbnails();
          };

          const btnBarRedo = document.createElement('button');
          btnBarRedo.type = 'button';
          btnBarRedo.id = 'btnInkBarRedo';
          btnBarRedo.className = 'ink-tool-btn';
          btnBarRedo.title = '다시 실행 (Ctrl+Y)';
          btnBarRedo.innerHTML = '<span class="ink-btn-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg></span>';
          btnBarRedo.onclick = (e) => {
            e.stopPropagation();
            if (typeof this.redo === 'function') this.redo();
            this.syncPenchatTopBarState();
            this.refreshPenchatThumbnails();
          };

          btnClearAll.insertAdjacentElement('beforebegin', btnBarUndo);
          btnClearAll.insertAdjacentElement('beforebegin', btnBarRedo);
        }

        const btnInkZoomOut = document.getElementById('btnInkZoomOut');
        if (btnInkZoomOut && !document.getElementById('btnInkZoomReset')) {
          const btnInkReset = document.createElement('button');
          btnInkReset.type = 'button';
          btnInkReset.id = 'btnInkZoomReset';
          btnInkReset.className = 'ink-tool-btn ink-zoom-pct-btn';
          btnInkReset.title = '100% 전체 맞춤 (재클릭 시 가로폭 맞춤)';
          btnInkReset.textContent = '100%';
          btnInkReset.onclick = (e) => {
            e.stopPropagation();
            if (!this._penchatLastFitDirty && this._penchatLastCanFitWidth) {
              this.fitPenchatViewportWidth();
            } else {
              this.resetPenchatViewportFit();
            }
          };
          btnInkZoomOut.insertAdjacentElement('afterend', btnInkReset);
        }
      }

      // 3) [☰ 메뉴 ➔ 환경 설정] 내 필기 바 설정을 [왼쪽|아래|오른쪽] 대신 Penchat 전용 [미니 리모컨 | 하단 바] 2택 스위치로 개편
      const dockGroup = document.getElementById('inkDockPositionGroup');
      if (dockGroup && !dockGroup.dataset.pcModeEnhanced) {
        dockGroup.dataset.pcModeEnhanced = '1';
        dockGroup.innerHTML = `
          <button type="button" class="vf-chip pc-ink-ui-mode-chip" data-ink-ui-mode="pill" title="자유롭게 옮겨 쓰는 컴팩트 미니 리모컨">미니 리모컨</button>
          <button type="button" class="vf-chip pc-ink-ui-mode-chip" data-ink-ui-mode="bar" title="화면 아래쪽 가로 일렬 필기바">하단 바</button>
        `;
        dockGroup.querySelectorAll('.pc-ink-ui-mode-chip').forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const mode = btn.dataset.inkUiMode;
            if (mode === 'pill') {
              if (typeof this.switchToQuickPillRemote === 'function') {
                this.switchToQuickPillRemote();
              }
            } else {
              this.setInkDockPosition('bottom', false, true);
              if (typeof this.switchToFullInkToolbar === 'function') {
                this.switchToFullInkToolbar();
              }
            }
            this._syncPenchatInkControllerModeChips();
          };
        });
        this._syncPenchatInkControllerModeChips();

        // 4) [☰ 메뉴 ➔ 환경 설정] 내 Pro 공유 링크 만료 기한(1일 · 7일 · 30일) 선택 줄 주입
        const parentDockRow = dockGroup.closest('.setting-inline-dock-row');
        if (parentDockRow && !document.getElementById('pcSettingShareExpiryRow')) {
          const expRow = document.createElement('div');
          expRow.id = 'pcSettingShareExpiryRow';
          expRow.className = 'setting-inline-dock-row pc-setting-expiry-row';
          expRow.innerHTML = `
            <span class="setting-name">링크 만료</span>
            <span id="lblPcSettingFreeExpiry" class="pc-setting-free-exp-tag">3일 자동 만료 (Free)</span>
            <div id="grpPcSettingProExpiry" class="vf-chip-group" style="display:none; grid-template-columns:repeat(3, minmax(44px, auto)); gap:4px;">
              <button type="button" class="vf-chip" data-pc-set-exp="1">1일</button>
              <button type="button" class="vf-chip active" data-pc-set-exp="7">7일</button>
              <button type="button" class="vf-chip" data-pc-set-exp="30">30일</button>
            </div>
          `;
          parentDockRow.insertAdjacentElement('afterend', expRow);
          expRow.querySelectorAll('[data-pc-set-exp]').forEach((chip) => {
            chip.onclick = (ev) => {
              ev.stopPropagation();
              const d = parseInt(chip.getAttribute('data-pc-set-exp') || '7', 10);
              const applied = typeof this.setProSelectedShareExpiryDays === 'function'
                ? this.setProSelectedShareExpiryDays(d)
                : d;
              this.syncPenchatMorePopoverUI();
              if (typeof this.showToast === 'function') {
                this.showToast(`공유 링크 만료 기한이 ${applied}일로 설정되었습니다.`);
              }
            };
          });
        }
      }
    }

    setPenchatPanMode(enablePan) {
      const nextPan = Boolean(enablePan);
      this._isPenchatPanMode = nextPan;
      document.body.classList.toggle('pc-pan-mode-active', nextPan);
      const dock = document.getElementById('penchatPanClutchDock');
      if (dock) {
        dock.classList.toggle('is-pan-active', nextPan);
      }
      const btn = document.getElementById('btnPenchatPanClutch');
      if (btn) {
        btn.setAttribute('aria-pressed', nextPan ? 'true' : 'false');
      }
      if (nextPan) {
        if (this.activeInkTool !== 'select' && _origSetActiveInkTool) {
          _origSetActiveInkTool.call(this, 'select');
        }
        document.querySelectorAll('[data-pc-tool]').forEach(b => b.classList.remove('active'));
        if (this.virtualStylusEl && !this.isAudioPlaying && !this._isAudioReplayActive) {
          this.virtualStylusEl.style.display = 'none';
        }
      } else {
        if (!this.isPanning && !this.isBoardPanning) {
          document.body.classList.remove('space-pan-dragging');
        }
        const activeTool = this._lastPenchatInkTool || 'pen';
        if (this.activeInkTool === 'select' && _origSetActiveInkTool) {
          _origSetActiveInkTool.call(this, activeTool);
        }
        document.querySelectorAll('[data-pc-tool]').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-pc-tool') === activeTool);
        });
      }
      if (typeof this.updateInkCursor === 'function') {
        this.updateInkCursor();
      }
    }

    togglePenchatPanMode() {
      this._closeAllPenchatPopovers();
      this.setPenchatPanMode(!this._isPenchatPanMode);
    }

    // =========================================================================
    // 1. 불러온 모든 스샷·사진·카메라 이미지를 카드 헤더 없는 100% Full-Fit 스테이지로 배치
    // =========================================================================
    setProblemCard(dataUrl, pageNum = 1, sourceCanvas = null, initialWidth = null, options = null) {
      if (!this._isPenchatMode) {
        return _origSetProblemCard.call(this, dataUrl, pageNum, sourceCanvas, initialWidth, options);
      }
      if (!this.extraProblemCards) this.extraProblemCards = [];
      const keepGraphMode = Boolean(options && options.keepGraphMode);
      if (!keepGraphMode && typeof this.enterBoardMode === 'function') {
        this.enterBoardMode();
      }
      this.isGraphCovered = true;

      if (typeof this.closeProblemCard === 'function') this.closeProblemCard();
      if (Array.isArray(this.extraProblemCards) && this.extraProblemCards.length > 0) {
        this.extraProblemCards.forEach(c => {
          if (c && c.el && c.el.parentNode) c.el.parentNode.removeChild(c.el);
        });
        this.extraProblemCards = [];
      }

      const baseYSpan = 8.4;
      this.ySpan = baseYSpan;
      this.xSpan = 11.5;
      this._suspendedPdfBoardState = null;
      this._isTempPdfProblemCard = false;
      this.panX = 0;
      this.panY = 0;
      if (typeof this.setZoomLevel === 'function') this.setZoomLevel(1.0);
      this.boardPanX = 0;
      this.boardPanY = 0;
      this.boardZoom = 1.0;

      let aspect = 0.75;
      if (sourceCanvas && sourceCanvas.width && sourceCanvas.height) {
        aspect = sourceCanvas.height / Math.max(1, sourceCanvas.width);
      } else if (options && typeof options.knownAspect === 'number' && options.knownAspect > 0) {
        aspect = options.knownAspect;
      } else if (typeof this.problemCardAspect === 'number' && this.problemCardAspect > 0) {
        aspect = this.problemCardAspect;
      }

      const { sw, sh } = this._getPenchatLiveStageViewportSize();
      const { padX, padY } = this._getPenchatStageViewportPadding(sw, sh);
      const availW = Math.max(100, sw - padX * 2);
      const availH = Math.max(90, sh - padY * 2);
      const unitScale = (sh / 2) / baseYSpan;
      let targetScreenW = availW;
      let targetScreenH = targetScreenW * aspect;
      if (targetScreenH > availH) {
        targetScreenH = availH;
        targetScreenW = targetScreenH / Math.max(0.05, aspect);
      }
      const mathW = targetScreenW / unitScale;
      const mathH = targetScreenH / unitScale;

      let pageCanvas = sourceCanvas || null;
      if (pageCanvas && !pageCanvas._mipCanvas && pageCanvas.width > 0 && pageCanvas.height > 0) {
        try {
          const mipC = document.createElement('canvas');
          mipC.width = Math.max(1, Math.round(pageCanvas.width * 0.5));
          mipC.height = Math.max(1, Math.round(pageCanvas.height * 0.5));
          const mipCtx = mipC.getContext('2d');
          mipCtx.imageSmoothingEnabled = true;
          mipCtx.imageSmoothingQuality = 'high';
          mipCtx.drawImage(pageCanvas, 0, 0, mipC.width, mipC.height);
          pageCanvas._mipCanvas = mipC;
        } catch (_) { }
      }

      const pbd = {
        pageNum: typeof pageNum === 'number' ? pageNum : 1,
        totalPages: this.pdfTotalPages || 1,
        isCustomImage: true,
        canvas: pageCanvas,
        dataUrl: dataUrl || '',
        aspect,
        mathW,
        mathH,
        centerX: 0,
        centerY: 0,
        baseYSpan
      };

      if (dataUrl && !pageCanvas) {
        const imgObj = new Image();
        imgObj.onload = () => {
          if (imgObj.naturalWidth > 0 && imgObj.naturalHeight > 0) {
            const realAspect = imgObj.naturalHeight / imgObj.naturalWidth;
            let builtCv = null;
            try {
              const cv = document.createElement('canvas');
              cv.width = imgObj.naturalWidth;
              cv.height = imgObj.naturalHeight;
              cv.getContext('2d').drawImage(imgObj, 0, 0);
              builtCv = cv;
            } catch (_) { }

            const syncTargetPbd = (target) => {
              if (!target || target.dataUrl !== dataUrl) return false;
              const prevAspect = target.aspect || 0.75;
              target.aspect = realAspect;
              target.pixelW = imgObj.naturalWidth;
              target.pixelH = imgObj.naturalHeight;
              if (builtCv && !target.canvas) target.canvas = builtCv;
              if (Math.abs(realAspect - prevAspect) > 0.006 && target.mathW > 0) {
                target.mathH = target.mathW * realAspect;
                return true;
              }
              return false;
            };

            const changedOrig = syncTargetPbd(pbd);
            const changedLive = (this.pdfPageBoardData && this.pdfPageBoardData !== pbd)
              ? syncTargetPbd(this.pdfPageBoardData)
              : changedOrig;

            if (Array.isArray(this.lessonPlaylistSlides)) {
              this.lessonPlaylistSlides.forEach(sl => {
                if (sl && sl.pdfPageBoardData && sl.pdfPageBoardData.dataUrl === dataUrl) {
                  syncTargetPbd(sl.pdfPageBoardData);
                }
              });
            }

            if (this.pdfPageBoardData && this.pdfPageBoardData.dataUrl === dataUrl) {
              if (changedLive) {
                if (this._hasPenchatCustomSharedZoom() && typeof this._pcApplySharedZoomOnSlideLoad === 'function') {
                  const activeSl = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
                    ? this.lessonPlaylistSlides[this.lessonPlaylistIndex]
                    : null;
                  this._pcApplySharedZoomOnSlideLoad(activeSl);
                } else {
                  this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
                }
              }
              this._inkBakeDirty = true;
              this.render();
            }
            this.refreshPenchatThumbnails();
          }
        };
        imgObj.src = dataUrl;
      }

      if (typeof this._invalidatePdfBoardHiResTile === 'function') {
        this._invalidatePdfBoardHiResTile(true);
      }
      this.pdfPageBoardData = pbd;
      this._penchatIsWidthFitted = false;
      if (typeof this._setPdfBoardFittedStageMeta === 'function') {
        this._setPdfBoardFittedStageMeta(pbd, sw, sh);
      }
      this.showAxes = false;
      if (typeof this.updateAxesUI === 'function') this.updateAxesUI();
      this._inkBakeDirty = true;
      this.syncPenchatEmptyGuideUI();
      this.render();
    }

    async openMultiplePdfPagesOnBoard(pageNumbers, options = {}) {
      if (!this._isPenchatMode || typeof _origOpenMultiPdfOnBoard !== 'function') {
        return _origOpenMultiPdfOnBoard ? _origOpenMultiPdfOnBoard.call(this, pageNumbers, options) : false;
      }
      const hadExistingBoardContent = this._hasPenchatActiveBoardContent();
      if (!hadExistingBoardContent) {
        this._resetPenchatSharedZoomState(true);
      }
      this._syncPenchatChromeTopVar();
      if (typeof this.resizeCanvas === 'function') {
        this.resizeCanvas();
      }
      const ok = await _origOpenMultiPdfOnBoard.call(this, pageNumbers, options);
      if (ok) {
        if (Array.isArray(this.lessonPlaylistSlides)) {
          this.lessonPlaylistSlides.forEach(sl => {
            if (!sl || !sl.pdfPageBoardData) return;
            const hasStrokes = (Array.isArray(sl.inkStrokes) && sl.inkStrokes.length > 0);
            if (!hasStrokes) {
              sl.pdfPageBoardData.centerX = 0;
              sl.pdfPageBoardData.centerY = 0;
              sl.panX = 0;
              sl.panY = 0;
            }
          });
        }
        if (this.pdfPageBoardData && (!Array.isArray(this.inkStrokes) || this.inkStrokes.length === 0)) {
          this.pdfPageBoardData.centerX = 0;
          this.pdfPageBoardData.centerY = 0;
        }
        if (hadExistingBoardContent && this._hasPenchatCustomSharedZoom()) {
          const curSl = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
            ? this.lessonPlaylistSlides[this.lessonPlaylistIndex]
            : null;
          this._pcApplySharedZoomOnSlideLoad(curSl);
        } else {
          this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
        }
        if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
          this.saveCurrentSlideIntoPlaylist();
        }
        this.refreshPenchatThumbnails();
        this.syncPenchatEmptyGuideUI();
        this.render();
      }
      return ok;
    }

    // =========================================================================
    // 2. 5대 초고속 자료 불러오기 (카메라 직행 · 사진첩 · 붙여넣기 · 화면캡처 · PDF)
    // =========================================================================
    _autoPauseRecordingBeforeNativePicker() {
      if (this.isAudioRecording && !this.isAudioRecordPaused) {
        this._autoPausedByPdfModal = true;
        if (typeof this.togglePauseAudioRecording === 'function') {
          this.togglePauseAudioRecording(true);
        }
      }
    }

    triggerPenchatCameraCapture() {
      this._closeAllPenchatPopovers();
      this._autoPauseRecordingBeforeNativePicker();
      const inp = document.getElementById('inputPcCamera');
      if (inp) {
        inp.value = '';
        inp.click();
      }
    }

    triggerPenchatPhotoGallery() {
      this._closeAllPenchatPopovers();
      this._autoPauseRecordingBeforeNativePicker();
      const inp = document.getElementById('inputPcPhoto');
      if (inp) {
        inp.value = '';
        inp.click();
      }
    }

    triggerPenchatFileOpen() {
      this._closeAllPenchatPopovers();
      this._autoPauseRecordingBeforeNativePicker();
      if (typeof this.triggerLocalFileExplorer === 'function') {
        this.triggerLocalFileExplorer(false);
      } else {
        const inp = document.getElementById('pdfFileInput');
        if (inp) {
          inp.value = '';
          inp.click();
        }
      }
    }

    _setPenchatImportedDocTitleHint(rawName) {
      const clean = String(rawName || '')
        .replace(/\.(pdf|png|jpe?g|webp|gif|bmp|penchat|html|graphly)$/i, '')
        .trim();
      if (clean && clean !== '문서' && clean !== '샘플_문서') {
        this._pcImportedDocTitleHint = clean.slice(0, 40);
      }
    }

    _parsePenchatPageRangeStr(rawStr, totalPages, maxCap = 60) {
      const total = Math.max(1, Number(totalPages) || 1);
      const cap = Math.max(1, Number(maxCap) || 60);
      const str = String(rawStr || '').trim();
      const result = [];
      const seen = new Set();
      let capped = false;
      if (!str) return { pages: [], capped: false };

      const tokens = str.split(/[,;/\s]+/).filter(Boolean);
      for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i];
        const mRange = tok.match(/^(\d+)\s*[-~–—]\s*(\d+)$/);
        if (mRange) {
          let a = parseInt(mRange[1], 10);
          let b = parseInt(mRange[2], 10);
          if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
          if (a > b) { const t = a; a = b; b = t; }
          a = Math.max(1, Math.min(total, a));
          b = Math.max(1, Math.min(total, b));
          for (let p = a; p <= b; p++) {
            if (!seen.has(p)) {
              if (result.length >= cap) { capped = true; break; }
              seen.add(p);
              result.push(p);
            }
          }
        } else if (/^\d+$/.test(tok)) {
          const p = parseInt(tok, 10);
          if (p >= 1 && p <= total && !seen.has(p)) {
            if (result.length >= cap) { capped = true; break; }
            seen.add(p);
            result.push(p);
          }
        }
        if (capped) break;
      }
      result.sort((x, y) => x - y);
      return { pages: result, capped };
    }

    _formatPenchatPageRangeStr(pagesIterable) {
      const arr = Array.from(pagesIterable || [])
        .map((n) => Math.round(Number(n)))
        .filter((n) => Number.isFinite(n) && n >= 1)
        .sort((a, b) => a - b);
      const uniq = [];
      for (let i = 0; i < arr.length; i++) {
        if (i === 0 || arr[i] !== arr[i - 1]) uniq.push(arr[i]);
      }
      if (!uniq.length) return '';
      const parts = [];
      let runStart = uniq[0];
      let runEnd = uniq[0];
      for (let i = 1; i < uniq.length; i++) {
        if (uniq[i] === runEnd + 1) {
          runEnd = uniq[i];
        } else {
          parts.push(runStart === runEnd ? `${runStart}` : `${runStart}-${runEnd}`);
          runStart = runEnd = uniq[i];
        }
      }
      parts.push(runStart === runEnd ? `${runStart}` : `${runStart}-${runEnd}`);
      return parts.join(', ');
    }

    closePenchatPdfPagePickerModal() {
      if (this._pcPdfPickerObserver) {
        try { this._pcPdfPickerObserver.disconnect(); } catch (_) { }
        this._pcPdfPickerObserver = null;
      }
      this._pcPdfPickerSession = null;
      const modal = document.getElementById('pcPdfPagePickerModal');
      if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
      }
    }

    openPenchatPdfPagePickerModal(pdf, fileName = '문서.pdf') {
      if (!pdf || typeof document === 'undefined') return;
      const totalPages = Math.max(1, Number(pdf.numPages) || 1);
      const MAX_IMPORT_PAGES = 60;

      let modal = document.getElementById('pcPdfPagePickerModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'pcPdfPagePickerModal';
        modal.className = 'smart-modal-backdrop pc-pdf-picker-backdrop';
        modal.innerHTML = `
          <div class="smart-modal-card pc-pdf-picker-card" role="dialog" aria-modal="true" aria-labelledby="lblPcPdfPickerTitle">
            <div class="smart-modal-header pc-pdf-picker-header">
              <div class="pc-pdf-picker-title-wrap">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span id="lblPcPdfPickerTitle" class="pc-pdf-picker-title">문서.pdf</span>
                <span id="lblPcPdfPickerTotalBadge" class="pc-pdf-picker-total-badge">총 2p</span>
              </div>
              <button type="button" id="btnPcPdfPickerClose" class="btn-modal-close" title="닫기 (ESC)">
                <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div class="pc-pdf-picker-range-bar">
              <label for="inpPcPdfRange" class="pc-pdf-range-lbl">페이지 입력</label>
              <input type="text" id="inpPcPdfRange" class="pc-pdf-range-input" placeholder="예: 1-5, 8, 12" autocomplete="off" spellcheck="false" />
              <button type="button" id="btnPcPdfSelectAll" class="pc-pdf-quick-btn">전체</button>
              <button type="button" id="btnPcPdfClearAll" class="pc-pdf-quick-btn">해제</button>
            </div>

            <div id="lblPcPdfPickerHint" class="pc-pdf-picker-hint">원하는 페이지를 클릭하거나 범위를 입력해 주세요 (Shift+클릭으로 구간 선택)</div>

            <div id="gridPcPdfPages" class="pc-pdf-picker-grid"></div>

            <div class="pc-pdf-picker-footer">
              <div id="wrapPcPdfInsertMode" class="pc-pdf-insert-mode-group" style="display:none;">
                <button type="button" class="pc-pdf-mode-chip active" data-pc-pdf-mode="append">현재 보드에 추가</button>
                <button type="button" class="pc-pdf-mode-chip" data-pc-pdf-mode="replace">새 보드로 열기</button>
              </div>
              <div class="pc-pdf-picker-footer-right">
                <button type="button" id="btnPcPdfPickerCancel" class="pc-pdf-cancel-btn">취소</button>
                <button type="button" id="btnPcPdfPickerConfirm" class="pc-pdf-confirm-btn">불러오기</button>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      if (this._pcPdfPickerObserver) {
        try { this._pcPdfPickerObserver.disconnect(); } catch (_) { }
        this._pcPdfPickerObserver = null;
      }

      const selectedSet = new Set();
      if (totalPages <= 15) {
        for (let p = 1; p <= totalPages; p++) selectedSet.add(p);
      } else {
        selectedSet.add(1);
      }

      const hasExistingBoard = this._hasPenchatActiveBoardContent();
      const session = {
        pdf,
        fileName,
        totalPages,
        selectedSet,
        lastClickedPage: 1,
        insertMode: 'append',
        submitting: false,
        token: Date.now()
      };
      this._pcPdfPickerSession = session;

      const lblTitle = document.getElementById('lblPcPdfPickerTitle');
      const lblBadge = document.getElementById('lblPcPdfPickerTotalBadge');
      const inpRange = document.getElementById('inpPcPdfRange');
      const lblHint = document.getElementById('lblPcPdfPickerHint');
      const gridEl = document.getElementById('gridPcPdfPages');
      const modeWrap = document.getElementById('wrapPcPdfInsertMode');
      const btnConfirm = document.getElementById('btnPcPdfPickerConfirm');

      if (lblTitle) lblTitle.textContent = fileName || '문서.pdf';
      if (lblBadge) lblBadge.textContent = `총 ${totalPages}p`;
      if (modeWrap) {
        modeWrap.style.display = hasExistingBoard ? 'inline-flex' : 'none';
        modeWrap.querySelectorAll('[data-pc-pdf-mode]').forEach((b) => {
          const m = b.getAttribute('data-pc-pdf-mode');
          b.classList.toggle('active', m === session.insertMode);
          b.onclick = () => {
            session.insertMode = m;
            modeWrap.querySelectorAll('[data-pc-pdf-mode]').forEach((x) => x.classList.toggle('active', x.getAttribute('data-pc-pdf-mode') === m));
          };
        });
      }

      const syncUiFromSelectedSet = (updateInput = true, cappedNotice = false) => {
        if (updateInput && inpRange) {
          inpRange.value = this._formatPenchatPageRangeStr(session.selectedSet);
        }
        const cnt = session.selectedSet.size;
        if (gridEl) {
          const cards = gridEl.children;
          for (let i = 0; i < cards.length; i++) {
            const c = cards[i];
            const p = i + 1;
            c.classList.toggle('is-selected', session.selectedSet.has(p));
          }
        }
        if (btnConfirm) {
          btnConfirm.disabled = (cnt === 0 || session.submitting);
          btnConfirm.textContent = session.submitting
            ? '불러오는 중...'
            : (cnt > 0 ? `${cnt}페이지 불러오기` : '페이지를 선택하세요');
        }
        if (lblHint) {
          if (cappedNotice || totalPages > MAX_IMPORT_PAGES) {
            lblHint.textContent = `한 보드에는 한 번에 최대 ${MAX_IMPORT_PAGES}페이지까지 불러올 수 있습니다 (현재 ${cnt}p 선택됨)`;
          } else {
            lblHint.textContent = `원하는 페이지를 클릭하거나 범위를 입력해 주세요 (현재 ${cnt} / ${totalPages}페이지 선택됨)`;
          }
        }
      };

      if (gridEl) {
        gridEl.innerHTML = '';
        const frag = document.createDocumentFragment();
        for (let p = 1; p <= totalPages; p++) {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'pc-pdf-thumb-item' + (session.selectedSet.has(p) ? ' is-selected' : '');
          card.dataset.pageNum = String(p);
          card.innerHTML = `
            <div class="pc-pdf-thumb-box">
              <canvas class="pc-pdf-thumb-cv"></canvas>
              <span class="pc-pdf-thumb-check" aria-hidden="true">✓</span>
            </div>
            <span class="pc-pdf-thumb-num">${p}</span>
          `;
          card.onclick = (ev) => {
            if (ev.shiftKey && session.lastClickedPage >= 1) {
              const a = Math.min(session.lastClickedPage, p);
              const b = Math.max(session.lastClickedPage, p);
              const shouldAdd = !session.selectedSet.has(p) || session.selectedSet.size === 1;
              let hitCap = false;
              for (let k = a; k <= b; k++) {
                if (shouldAdd) {
                  if (!session.selectedSet.has(k)) {
                    if (session.selectedSet.size >= MAX_IMPORT_PAGES) { hitCap = true; break; }
                    session.selectedSet.add(k);
                  }
                } else {
                  session.selectedSet.delete(k);
                }
              }
              session.lastClickedPage = p;
              syncUiFromSelectedSet(true, hitCap);
              return;
            }
            let hitCap = false;
            if (session.selectedSet.has(p)) {
              session.selectedSet.delete(p);
            } else if (session.selectedSet.size >= MAX_IMPORT_PAGES) {
              hitCap = true;
            } else {
              session.selectedSet.add(p);
            }
            session.lastClickedPage = p;
            syncUiFromSelectedSet(true, hitCap);
          };
          frag.appendChild(card);
        }
        gridEl.appendChild(frag);

        const renderThumb = async (cardEl) => {
          if (!cardEl || cardEl.dataset.rendered === '1' || this._pcPdfPickerSession !== session) return;
          cardEl.dataset.rendered = '1';
          const pNum = parseInt(cardEl.dataset.pageNum || '1', 10);
          try {
            const page = await pdf.getPage(pNum);
            if (this._pcPdfPickerSession !== session) return;
            const vp1 = page.getViewport({ scale: 1 });
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const targetCssW = 112;
            const scale = (targetCssW / Math.max(40, vp1.width)) * dpr;
            const vp = page.getViewport({ scale });
            const cv = cardEl.querySelector('.pc-pdf-thumb-cv');
            if (!cv) return;
            cv.width = Math.max(1, Math.round(vp.width));
            cv.height = Math.max(1, Math.round(vp.height));
            const ctx = cv.getContext('2d', { alpha: false });
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, cv.width, cv.height);
            await page.render({ canvasContext: ctx, viewport: vp }).promise;
          } catch (_) { }
        };

        if (typeof IntersectionObserver === 'function') {
          const obs = new IntersectionObserver((entries) => {
            entries.forEach((ent) => {
              if (ent.isIntersecting) {
                obs.unobserve(ent.target);
                renderThumb(ent.target);
              }
            });
          }, { root: gridEl, rootMargin: '180px 0px' });
          this._pcPdfPickerObserver = obs;
          Array.from(gridEl.children).forEach((c) => obs.observe(c));
        } else {
          Array.from(gridEl.children).slice(0, 24).forEach((c) => renderThumb(c));
        }
      }

      const executeImport = async () => {
        if (!this._pcPdfPickerSession || session.submitting) return;
        const pages = Array.from(session.selectedSet).sort((a, b) => a - b);
        if (!pages.length) return;
        session.submitting = true;
        syncUiFromSelectedSet(false);
        try {
          if (hasExistingBoard && session.insertMode === 'replace') {
            this._resetPenchatStudioBoardImmediate(true);
          }
          this.pdfDoc = pdf;
          this.pdfTotalPages = totalPages;
          this.pdfFileName = fileName;
          await this.openMultiplePdfPagesOnBoard(pages);
          this._setPenchatImportedDocTitleHint(fileName);
          this.closePenchatPdfPagePickerModal();
          this.refreshPenchatThumbnails();
          this.showToast(`📄 ${fileName} (${pages.length}페이지)를 불러왔습니다.`);
        } finally {
          session.submitting = false;
          if (this._pcPdfPickerSession === session) {
            syncUiFromSelectedSet(false);
          }
        }
      };

      if (inpRange) {
        inpRange.oninput = () => {
          const parsed = this._parsePenchatPageRangeStr(inpRange.value, totalPages, MAX_IMPORT_PAGES);
          session.selectedSet.clear();
          parsed.pages.forEach((p) => session.selectedSet.add(p));
          syncUiFromSelectedSet(false, parsed.capped);
        };
        inpRange.onkeydown = (ev) => {
          ev.stopPropagation();
          if (ev.key === 'Enter') {
            ev.preventDefault();
            const parsed = this._parsePenchatPageRangeStr(inpRange.value, totalPages, MAX_IMPORT_PAGES);
            if (parsed.pages.length > 0) {
              session.selectedSet.clear();
              parsed.pages.forEach((p) => session.selectedSet.add(p));
              syncUiFromSelectedSet(false, parsed.capped);
              executeImport();
            }
          } else if (ev.key === 'Escape') {
            ev.preventDefault();
            this.closePenchatPdfPagePickerModal();
          }
        };
      }

      const btnAll = document.getElementById('btnPcPdfSelectAll');
      if (btnAll) {
        btnAll.onclick = () => {
          session.selectedSet.clear();
          const lim = Math.min(totalPages, MAX_IMPORT_PAGES);
          for (let p = 1; p <= lim; p++) session.selectedSet.add(p);
          syncUiFromSelectedSet(true, totalPages > MAX_IMPORT_PAGES);
        };
      }
      const btnClear = document.getElementById('btnPcPdfClearAll');
      if (btnClear) {
        btnClear.onclick = () => {
          session.selectedSet.clear();
          syncUiFromSelectedSet(true, false);
          if (inpRange) {
            try { inpRange.focus(); } catch (_) { }
          }
        };
      }
      const btnClose = document.getElementById('btnPcPdfPickerClose');
      if (btnClose) btnClose.onclick = () => this.closePenchatPdfPagePickerModal();
      const btnCancel = document.getElementById('btnPcPdfPickerCancel');
      if (btnCancel) btnCancel.onclick = () => this.closePenchatPdfPagePickerModal();
      if (btnConfirm) btnConfirm.onclick = () => executeImport();

      syncUiFromSelectedSet(true, false);
      modal.style.display = 'flex';
      modal.classList.add('show');
      requestAnimationFrame(() => {
        if (inpRange) {
          try {
            inpRange.focus();
            if (totalPages > 15) inpRange.select();
          } catch (_) { }
        }
      });
    }

    triggerPenchatPdfPicker() {
      this.triggerPenchatFileOpen();
    }

    _hasPenchatActiveBoardContent() {
      if (this.pdfPageBoardData) return true;
      if (Array.isArray(this.inkStrokes) && this.inkStrokes.length > 0) return true;
      if (Array.isArray(this.boardStickers) && this.boardStickers.length > 0) return true;
      if (this.audioSyncData && Number(this.audioSyncData.durationMs) > 0) return true;
      if (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides)) {
        if (this.lessonPlaylistSlides.length > 1) return true;
        for (let i = 0; i < this.lessonPlaylistSlides.length; i++) {
          const sl = this.lessonPlaylistSlides[i];
          if (!sl) continue;
          if (sl.pdfPageBoardData) return true;
          if (sl.audioSyncData && Number(sl.audioSyncData.durationMs) > 0) return true;
          if (Array.isArray(sl.inkStrokes) && sl.inkStrokes.length > 0) return true;
          if (sl.historyJson) {
            try {
              const h = typeof sl.historyJson === 'string' ? JSON.parse(sl.historyJson) : sl.historyJson;
              if (h && Array.isArray(h.inkStrokes) && h.inkStrokes.length > 0) return true;
            } catch (_) { }
          }
        }
      }
      return false;
    }

    _computePenchatBoardQuickContentSig() {
      if (!this._hasPenchatActiveBoardContent()) return 'EMPTY';
      if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
        this.saveCurrentSlideIntoPlaylist();
      }
      const slides = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
        ? this.lessonPlaylistSlides
        : [typeof this.serializeFullSlideState === 'function' ? this.serializeFullSlideState('현재 보드') : null];
      const parts = [`len:${slides.length}`];
      for (let i = 0; i < slides.length; i++) {
        const sl = slides[i];
        if (!sl) continue;
        const pSig = typeof this._computeSlidePureEditSignature === 'function'
          ? this._computeSlidePureEditSignature(sl)
          : String((sl.historyJson && sl.historyJson.length) || 0);
        const audDur = (sl.audioSyncData && Number(sl.audioSyncData.durationMs)) || 0;
        const pbdPage = (sl.pdfPageBoardData && sl.pdfPageBoardData.pageNum) || 0;
        parts.push(`${i}:${pbdPage}:${audDur}:${pSig}`);
      }
      return parts.join('|');
    }

    _resetPenchatStudioBoardImmediate(keepPdfDoc = false) {
      this.hidePenchatInstantLinkBanner();
      this._penchatManualThumbPref = null;
      this._penchatBlankBoardStarted = false;
      this._lastPenchatBoardShareMeta = null;
      this._pcBoardSessionId = 'pcb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
      this._pcAutoSavedVaultItemId = '';
      this._pcLastAutoSavedSig = '';
      if (!keepPdfDoc) {
        this._pcImportedDocTitleHint = '';
      }
      this._activeLoadedCloudLibraryMeta = null;
      this._resetPenchatSharedZoomState(true);

      const savedPdf = keepPdfDoc ? this.pdfDoc : null;
      const savedPdfTotal = keepPdfDoc ? this.pdfTotalPages : 0;
      const savedPdfName = keepPdfDoc ? this.pdfFileName : '';

      if (typeof this.clearAllSlidesAndReset === 'function') {
        this.clearAllSlidesAndReset();
      } else if (typeof this.resetNewCanvas === 'function') {
        this.resetNewCanvas();
      }

      if (keepPdfDoc && savedPdf) {
        this.pdfDoc = savedPdf;
        this.pdfTotalPages = savedPdfTotal;
        this.pdfFileName = savedPdfName;
      }

      this.isGraphCovered = true;
      this.showAxes = false;
      if (typeof this.updateAxesUI === 'function') this.updateAxesUI();
      this.setActiveInkTool('pen');
      this._applyPenchatInkColor(PENCHAT_DEFAULT_COLOR);
      this.refreshPenchatThumbnails();
      this.syncPenchatEmptyGuideUI();
      if (typeof this.render === 'function') this.render();
    }

    _promptPenchatSaveBeforeNewBoardModal(hasRecordedAudio = false) {
      return new Promise((resolve) => {
        if (typeof document === 'undefined') { resolve('discard'); return; }
        let modal = document.getElementById('pcSaveBeforeNewBoardModal');
        if (!modal) {
          modal = document.createElement('div');
          modal.id = 'pcSaveBeforeNewBoardModal';
          modal.className = 'smart-modal-backdrop pc-save-before-new-backdrop';
          modal.innerHTML = `
            <div class="smart-modal-card pc-save-before-new-card" role="dialog" aria-modal="true">
              <div class="pc-sbn-title">현재 보드를 보관함에 저장할까요?</div>
              <div id="lblPcSbnDesc" class="pc-sbn-desc">아직 링크 복사(자동 저장) 전인 필기가 있습니다.</div>
              <div class="pc-sbn-actions">
                <button type="button" id="btnPcSbnCancel" class="pc-sbn-btn is-cancel">취소</button>
                <button type="button" id="btnPcSbnDiscard" class="pc-sbn-btn is-discard">그냥 비우기</button>
                <button type="button" id="btnPcSbnSaveAndNew" class="pc-sbn-btn is-save">보관함 저장 후 새 보드</button>
              </div>
            </div>
          `;
          document.body.appendChild(modal);
        }
        const desc = document.getElementById('lblPcSbnDesc');
        if (desc) {
          desc.textContent = hasRecordedAudio
            ? '아직 저장되지 않은 페이지와 음성 녹화가 있습니다. 보관함에 저장하고 새 보드를 열 수 있습니다.'
            : '아직 링크 복사(자동 저장)를 하지 않은 필기 내용입니다. 보관함에 저장하고 새 보드를 열까요?';
        }
        const finish = (choice) => {
          modal.classList.remove('show');
          modal.style.display = 'none';
          resolve(choice);
        };
        document.getElementById('btnPcSbnCancel').onclick = () => finish('cancel');
        document.getElementById('btnPcSbnDiscard').onclick = () => finish('discard');
        document.getElementById('btnPcSbnSaveAndNew').onclick = () => finish('save');
        modal.style.display = 'flex';
        modal.classList.add('show');
      });
    }

    async requestPenchatNewBoardReset() {
      this._closeAllPenchatPopovers();
      if (!this.isDrawerCollapsed && typeof this.closeDrawer === 'function') {
        this.closeDrawer();
      }
      if (this.isAudioRecording) {
        if (typeof this.clearAllSlidesAndReset === 'function') {
          this.clearAllSlidesAndReset();
        }
        return;
      }

      if (this._hasPenchatActiveBoardContent()) {
        const curSig = this._computePenchatBoardQuickContentSig();
        const isAlreadyAutoSavedClean = Boolean(this._pcLastAutoSavedSig && this._pcLastAutoSavedSig === curSig);

        if (isAlreadyAutoSavedClean) {
          this._resetPenchatStudioBoardImmediate(false);
          if (typeof this.showToast === 'function') {
            this.showToast('✓ 이전 보드는 보관함에 자동 저장되어 있습니다. 새 보드를 열었습니다.');
          }
          return;
        }

        const hasRecordedAudio = Boolean(
          (this.audioSyncData && Number(this.audioSyncData.durationMs) > 0) ||
          (Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.some(sl => sl && sl.audioSyncData && Number(sl.audioSyncData.durationMs) > 0))
        );

        if (this.cloudUser && this.cloudUser.uid) {
          const choice = await this._promptPenchatSaveBeforeNewBoardModal(hasRecordedAudio);
          if (!choice || choice === 'cancel') return;
          if (choice === 'save') {
            await this._autoSaveCurrentPenchatBoardToVault({
              shortId: '',
              hasAudio: hasRecordedAudio,
              mode: 'new_board_backup',
              showToastOnDone: true
            });
          }
        } else if (typeof this.promptCloudConfirmDialog === 'function') {
          const ok = await this.promptCloudConfirmDialog({
            title: '새 보드로 비울까요?',
            descHtml: hasRecordedAudio
              ? '아직 링크를 복사하지 않은 페이지와 녹화 음성이 초기화됩니다.'
              : '아직 링크를 복사하지 않은 필기 내용이 초기화됩니다.',
            confirmLabel: '새 보드 열기',
            cancelLabel: '취소',
            isDanger: true,
            defaultFocus: 'cancel'
          });
          if (!ok) return;
        }
      }

      this._resetPenchatStudioBoardImmediate(false);
    }

    startPenchatBlankBoard() {
      this._closeAllPenchatPopovers();
      this._penchatBlankBoardStarted = true;
      if (!this.isInkMode && typeof this.toggleInkMode === 'function') {
        this.toggleInkMode(true);
      }
      if (this.activeInkTool === 'select' || this._isPenchatPanMode) {
        this.setActiveInkTool('pen');
      }
      this.refreshPenchatThumbnails();
      this.syncPenchatEmptyGuideUI();
      if (typeof this.render === 'function') this.render();
    }

    appendBlankCanvasToPlaylist() {
      this._penchatBlankBoardStarted = true;
      this._penchatManualThumbPref = null;
      if (typeof this.handleNewCanvasButtonClick === 'function') {
        this.handleNewCanvasButtonClick();
      }
      this.isGraphCovered = true;
      this.showAxes = false;
      if (typeof this.updateAxesUI === 'function') {
        this.updateAxesUI();
      }
      const curSl = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
        ? this.lessonPlaylistSlides[this.lessonPlaylistIndex]
        : null;
      if (curSl) {
        curSl.showAxes = false;
        curSl.isGraphCovered = true;
      }
      if (this._hasPenchatCustomSharedZoom()) {
        this._pcApplySharedZoomOnSlideLoad(curSl);
      }
      this.refreshPenchatThumbnails();
      this.syncPenchatEmptyGuideUI();
      if (typeof this.render === 'function') {
        this.render();
      }
    }

    async pasteImageFromClipboardButton() {
      this._closeAllPenchatPopovers();
      try {
        if (!navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
          this.showToast('이 브라우저에서는 [Ctrl+V] 또는 길게 눌러 붙여넣기를 이용해 주세요.', { important: true });
          return;
        }
        const items = await navigator.clipboard.read();
        const imageFiles = [];
        for (const item of items) {
          const imgType = item.types ? item.types.find(t => t.startsWith('image/')) : null;
          if (imgType) {
            const blob = await item.getType(imgType);
            if (blob) {
              const ext = imgType.split('/')[1] || 'png';
              const file = new File([blob], `clipboard_${Date.now()}.${ext}`, { type: imgType });
              file._customClipboardLabel = '클립보드 캡처';
              imageFiles.push(file);
            }
          }
        }
        if (imageFiles.length > 0) {
          await this.loadImagesOnePerSlide(imageFiles);
          this.refreshPenchatThumbnails();
          this.syncPenchatEmptyGuideUI();
        } else {
          this.showToast('클립보드에 복사된 이미지가 없습니다. 스크린샷을 먼저 복사해 주세요.', { important: true });
        }
      } catch (_) {
        this.showToast('클립보드 읽기 권한을 허용하거나 [Ctrl+V]로 붙여넣어 주세요.', { important: true });
      }
    }

    async captureScreenToBoard() {
      this._closeAllPenchatPopovers();
      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getDisplayMedia !== 'function') {
        this.showToast('모바일·태블릿에서는 스크린샷 촬영 후 [붙여넣기] 또는 [이미지 선택]을 이용해 주세요.', { important: true });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: { cursor: 'always' }, audio: false });
        const video = document.createElement('video');
        video.playsInline = true;
        video.muted = true;
        video.srcObject = stream;
        await video.play();
        await new Promise(r => setTimeout(r, 160));
        const vw = Math.max(1, video.videoWidth || 1920);
        const vh = Math.max(1, video.videoHeight || 1080);
        const cv = document.createElement('canvas');
        cv.width = vw;
        cv.height = vh;
        cv.getContext('2d').drawImage(video, 0, 0, vw, vh);
        stream.getTracks().forEach(tr => tr.stop());
        video.srcObject = null;
        const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
        if (blob) {
          const file = new File([blob], `screen_${Date.now()}.png`, { type: 'image/png' });
          file._customClipboardLabel = '화면 캡처';
          await this.loadImagesOnePerSlide([file]);
          this.refreshPenchatThumbnails();
          this.syncPenchatEmptyGuideUI();
        }
      } catch (_) { }
    }

    // =========================================================================
    // 3. 원테이크 연속 다중페이지 녹화 & 120Hz 무중단 리플레이 엔진
    // =========================================================================
    _ensurePenchatPlaylistInitialized() {
      if (!this.isLessonPlaylistActive || !Array.isArray(this.lessonPlaylistSlides) || this.lessonPlaylistSlides.length === 0) {
        const uid = (typeof this._allocateSlideUid === 'function') ? this._allocateSlideUid() : `sl_${Date.now()}_0`;
        const firstSlide = this.serializeFullSlideState('1', uid);
        this.lessonPlaylistSlides = [firstSlide];
        this.lessonPlaylistIndex = 0;
        this.isLessonPlaylistActive = true;
      }
      if (typeof this._ensurePlaylistSlideUids === 'function') {
        this._ensurePlaylistSlideUids(this.lessonPlaylistSlides, true);
      }
    }

    _stashCurrentSlideOneTakeData() {
      if (!this._oneTakeSession || !this._oneTakeSession.active) return;
      this._ensurePenchatPlaylistInitialized();
      const idx = Math.max(0, Math.min(this.lessonPlaylistSlides.length - 1, this.lessonPlaylistIndex || 0));
      const sl = this.lessonPlaylistSlides[idx];
      if (!sl) return;
      const uid = sl.slideUid || `idx_${idx}`;

      if (this._activeRecLassoOp && typeof this._commitAudioLassoTransformOp === 'function') {
        try { this._commitAudioLassoTransformOp(); } catch (_) { }
      }
      this._recordAudioWorkspaceStateIfNeeded(true, true);
      const finalKf = this._captureAudioWorkspaceKeyframe();

      this._oneTakeSession.perSlideRecMap.set(uid, {
        initialState: this.audioInitialState || finalKf,
        finalState: finalKf,
        timeline: Array.isArray(this.audioTimeline) ? [...this.audioTimeline] : [],
        laserStrokes: Array.isArray(this.audioLaserStrokes) ? [...this.audioLaserStrokes] : [],
        erasedStrokes: Array.isArray(this.audioErasedStrokes) ? [...this.audioErasedStrokes] : [],
        cardAssetPool: (this.audioCardAssetPool && typeof this.audioCardAssetPool === 'object')
          ? JSON.parse(JSON.stringify(this.audioCardAssetPool))
          : {},
        archivedPdfBoards: (this.audioArchivedPdfBoards && typeof this.audioArchivedPdfBoards === 'object')
          ? JSON.parse(JSON.stringify(this.audioArchivedPdfBoards))
          : {}
      });
    }

    _finalizeCurrentSlideAudioSegmentBeforeSwitch(nextSlideIdx = null, explicitNextStartMs = null, explicitNextSlideUid = '') {
      if (this._isPenchatMode && this._oneTakeSession && this._oneTakeSession.active && this.isAudioRecording) {
        // 원테이크 연속 녹화: MediaRecorder를 절대 끊지 않고 현재 슬라이드 타임라인만 스태시!
        this._stashCurrentSlideOneTakeData();
        return;
      }
      return _origFinalizeSlideSeg.call(this, nextSlideIdx, explicitNextStartMs, explicitNextSlideUid);
    }

    _beginNextSlideAudioSegmentAfterSwitch(options = null) {
      if (this._isPenchatMode && this._oneTakeSession && this._oneTakeSession.active && this.isAudioRecording) {
        this._ensurePenchatPlaylistInitialized();
        const idx = Math.max(0, Math.min(this.lessonPlaylistSlides.length - 1, this.lessonPlaylistIndex || 0));
        const sl = this.lessonPlaylistSlides[idx];
        const uid = (sl && sl.slideUid) ? sl.slideUid : `idx_${idx}`;
        const nowElapsed = this.getAudioRecordElapsedMs();

        const existing = this._oneTakeSession.perSlideRecMap.get(uid);
        if (existing) {
          this.audioInitialState = existing.initialState;
          this.audioTimeline = [...existing.timeline];
          this.audioLaserStrokes = [...existing.laserStrokes];
          this.audioErasedStrokes = [...existing.erasedStrokes];
          this.audioCardAssetPool = JSON.parse(JSON.stringify(existing.cardAssetPool || {}));
          this.audioArchivedPdfBoards = JSON.parse(JSON.stringify(existing.archivedPdfBoards || {}));
        } else {
          this._markSlideItemsPreExistingForAudio(false);
          this.audioInitialState = this._captureAudioWorkspaceKeyframe();
          this.audioTimeline = [];
          this.audioLaserStrokes = [];
          this.audioErasedStrokes = [];
          this.audioCardAssetPool = {};
          this.audioArchivedPdfBoards = {};
        }

        this._oneTakeSession.pageTimeline.push({
          t: nowElapsed,
          slideIdx: idx,
          slideUid: uid
        });

        // 페이지 썸네일 클릭 전환 직후 새 슬라이드 타임라인 첫 프레임에 포인터 위치를 끊김 없이 인계
        if (
          this._lastRecordedCursorPos &&
          typeof this._lastRecordedCursorPos.x === 'number' &&
          typeof this._lastRecordedCursorPos.y === 'number'
        ) {
          const handoffBarId = this._lastRecordedUiBarId || '';
          const handoffBtnKey = (handoffBarId === 'penchatThumbBar')
            ? `pcSlide:${idx}`
            : (this._lastRecordedUiBtnKey || '');
          const handoffEv = {
            t: nowElapsed,
            type: 'cursor',
            x: Math.round(this._lastRecordedCursorPos.x * 10) / 10,
            y: Math.round(this._lastRecordedCursorPos.y * 10) / 10,
            color: this._lastRecordedCursorColor || this.currentInkColor || PENCHAT_DEFAULT_COLOR,
            isDrawing: false,
            cursorKind: this._lastRecordedCursorKind || (handoffBarId ? 'pointer' : 'pen'),
            pt: this._lastRecordedCursorPt || 'm'
          };
          if (handoffBarId) {
            handoffEv.uiScreen = true;
            handoffEv.uiBarId = handoffBarId;
            if (handoffBtnKey) handoffEv.uiBtnKey = handoffBtnKey;
          }
          this.audioTimeline.push(handoffEv);
        }

        this._lastRecordedStateHash = '';
        this._recordAudioWorkspaceStateIfNeeded(true);
        this.syncPenchatTopBarState();
        this.refreshPenchatThumbnails();
        return;
      }
      return _origBeginNextSlideSeg.call(this, options);
    }

    async startPenchatOneTakeRecording() {
      this._closeAllPenchatPopovers();
      this.hidePenchatInstantLinkBanner();
      if (this.isAudioRecording || this._isStartingAudioRecording) return;

      this._ensurePenchatPlaylistInitialized();
      this.saveCurrentSlideIntoPlaylist();

      // 녹화 시작 전에 모든 페이지의 기존 필기를 preExisting으로 보존하고 이전 녹화 데이터 초기화
      for (let i = 0; i < this.lessonPlaylistSlides.length; i++) {
        const sl = this.lessonPlaylistSlides[i];
        if (!sl) continue;
        sl.audioSyncData = null;
        if (sl.historyJson) {
          try {
            const hObj = typeof sl.historyJson === 'string' ? JSON.parse(sl.historyJson) : sl.historyJson;
            if (hObj && Array.isArray(hObj.inkStrokes)) {
              hObj.inkStrokes.forEach((st, k) => {
                if (!st) return;
                if (!st.id) st.id = `pre_${i}_${k}_${Date.now().toString(36)}`;
                st.preExisting = true;
                delete st.tStart;
                delete st.tEnd;
              });
              sl.historyJson = JSON.stringify(hObj);
            }
          } catch (_) { }
        }
      }

      this._penchatPreIssuedShortId = 's' + this._generateSecureRandomAlphaNum(12);
      const startIdx = this.lessonPlaylistIndex || 0;
      const startSlide = this.lessonPlaylistSlides[startIdx];
      const startUid = (startSlide && startSlide.slideUid) ? startSlide.slideUid : `idx_${startIdx}`;

      this._oneTakeSession = {
        active: true,
        sessionId: Date.now(),
        pageTimeline: [{ t: 0, slideIdx: startIdx, slideUid: startUid }],
        perSlideRecMap: new Map()
      };

      await this.startAudioRecording({ skipOverwriteConfirm: true });
      if (!this.isAudioRecording) {
        this._oneTakeSession = null;
        return;
      }

      if (this._isPenchatSwipeMode) {
        this._selectPenchatTool('pen');
      }
      this.syncPenchatTopBarState();
      this.syncPenchatEmptyGuideUI();
    }

    async stopPenchatRecordingAndCopyLink() {
      if (!this.isAudioRecording) return;

      const preUsage = typeof this.getShareDailyUsageStatus === 'function'
        ? this.getShareDailyUsageStatus()
        : null;
      const isDailyExhausted = Boolean(preUsage && preUsage.dailyLimit > 0 && preUsage.remainingCount <= 0);

      // 1) [0.001초 동기 제스처]: 모바일 Safari 클립보드 차단을 막기 위해 선발급된 링크를 즉시 클립보드에 복사! (단, 일일 무료 한도 소진 시 미복사)
      const shortId = (this._penchatPreIssuedShortId && /^s[a-z0-9]{10,32}$/.test(this._penchatPreIssuedShortId))
        ? this._penchatPreIssuedShortId
        : ('s' + this._generateSecureRandomAlphaNum(12));
      this._penchatPreIssuedShortId = '';
      const shareUrl = `${this.getPublicShareBaseUrl()}?s=${shortId}`;

      let copied = false;
      if (!isDailyExhausted) {
        if (typeof this._copyTextToClipboardReliable === 'function') {
          copied = await this._copyTextToClipboardReliable(shareUrl).catch(() => false);
        } else if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          copied = await navigator.clipboard.writeText(shareUrl).then(() => true, () => false);
        }
      }

      const oneTakeSnap = this._oneTakeSession;
      if (oneTakeSnap && oneTakeSnap.active) {
        this._stashCurrentSlideOneTakeData();
        oneTakeSnap.active = false;
      }
      this._oneTakeSession = null;

      this.showPenchatInstantLinkBanner({
        mode: 'uploading',
        url: shareUrl,
        title: copied ? '링크 복사 완료 · 녹화 데이터를 마무리 중입니다...' : '녹화 데이터를 업로드하고 있습니다...',
        subMeta: `${shareUrl.replace(/^https?:\/\//i, '')} · 잠시만 기다려 주세요`,
        resetSession: true,
        hasAudio: true
      });

      // 2) 단일 MediaRecorder 정지 및 최종 Opus 오디오 Blob -> DataURL 변환 대기
      await this.stopAudioRecording();
      this.syncPenchatTopBarState();

      // 3) 전체 슬라이드에 원테이크 통합 타임라인(oneTakePageTimeline) 및 마스터 오디오 연결
      this._ensurePenchatPlaylistInitialized();
      this.saveCurrentSlideIntoPlaylist();

      const activeIdx = this.lessonPlaylistIndex || 0;
      const masterSync = this.audioSyncData || (this.lessonPlaylistSlides[activeIdx] && this.lessonPlaylistSlides[activeIdx].audioSyncData);

      if (masterSync && oneTakeSnap) {
        const totalDurMs = Math.max(500, Number(masterSync.durationMs) || 1000);
        const masterAudioUrl = masterSync.audioDataUrl || '';
        const masterMime = masterSync.mimeType || 'audio/webm';
        const masterSegments = [{
          segUid: `ot_${Date.now()}`,
          startMs: 0,
          endMs: totalDurMs,
          durationMs: totalDurMs,
          audioDataUrl: masterAudioUrl,
          mimeType: masterMime,
          nextSlideIdx: null,
          nextSlideStartMs: 0
        }];

        // slideUid -> 최신 slideIdx 정규화
        const uidToIdx = new Map();
        this.lessonPlaylistSlides.forEach((sl, i) => {
          if (sl && sl.slideUid) uidToIdx.set(sl.slideUid, i);
        });
        const cleanPageTimeline = oneTakeSnap.pageTimeline.map(ev => ({
          t: Math.max(0, Math.round(Number(ev.t) || 0)),
          slideIdx: uidToIdx.has(ev.slideUid) ? uidToIdx.get(ev.slideUid) : Math.max(0, Number(ev.slideIdx) || 0),
          slideUid: ev.slideUid || ''
        }));

        for (let i = 0; i < this.lessonPlaylistSlides.length; i++) {
          const sl = this.lessonPlaylistSlides[i];
          if (!sl) continue;
          const uid = sl.slideUid || `idx_${i}`;
          const recEntry = oneTakeSnap.perSlideRecMap.get(uid);

          // 한 번도 방문하지 않은 슬라이드도 시크(Seek) 시 안전하게 표시되도록 기본 키프레임 생성
          const fallbackKf = recEntry ? recEntry.initialState : (masterSync.initialState || null);
          sl.audioSyncData = {
            version: '1.2',
            sessionId: oneTakeSnap.sessionId,
            createdAt: Date.now(),
            stageW: masterSync.stageW || this.screenWidth || 1280,
            stageH: masterSync.stageH || this.screenHeight || 800,
            durationMs: totalDurMs,
            mimeType: masterMime,
            audioDataUrl: (i === 0) ? masterAudioUrl : '',
            audioSegments: (i === 0) ? masterSegments : [{
              segUid: `ot_ref_${i}`,
              startMs: 0,
              endMs: totalDurMs,
              durationMs: totalDurMs,
              audioDataUrl: '',
              mimeType: masterMime,
              nextSlideIdx: null,
              nextSlideStartMs: 0
            }],
            _isOneTakeGlobal: true,
            _oneTakeSharedAudioFromSlide0: (i > 0),
            oneTakePageTimeline: cleanPageTimeline,
            initialState: recEntry ? recEntry.initialState : fallbackKf,
            finalState: recEntry ? recEntry.finalState : fallbackKf,
            timeline: recEntry ? recEntry.timeline : [],
            laserStrokes: recEntry ? recEntry.laserStrokes : [],
            erasedStrokes: recEntry ? recEntry.erasedStrokes : [],
            cardAssetPool: recEntry ? (recEntry.cardAssetPool || {}) : {},
            archivedPdfBoards: recEntry ? (recEntry.archivedPdfBoards || {}) : {}
          };
        }

        // 로컬 메모리에서는 즉시 모든 슬라이드가 마스터 오디오를 참조할 수 있게 연결 (직렬화 시 createCloudSharePackage 직전 분리)
        this._bindInMemoryOneTakeAudioRefs(this.lessonPlaylistSlides);
        this.audioSyncData = this.lessonPlaylistSlides[activeIdx].audioSyncData;
      }

      const uploadedId = await this._withDetachedOneTakeSharedAudio(() =>
        this.createCloudSharePackage('all', null, { preIssuedShortId: shortId })
      );

      const pageCnt = Array.isArray(this.lessonPlaylistSlides) ? Math.max(1, this.lessonPlaylistSlides.length) : 1;
      const durSec = Math.max(1, Math.round(((this.audioSyncData && this.audioSyncData.durationMs) || 1000) / 1000));
      const expText = this._getPenchatShareExpiryText(false);

      if (uploadedId) {
        this._recordLastPenchatBoardShareMeta(uploadedId);
        const finalUrl = `${this.getPublicShareBaseUrl()}?s=${uploadedId}`;
        if (uploadedId !== shortId && typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(finalUrl).catch(() => false);
        }
        const autoRes = await this._autoSaveCurrentPenchatBoardToVault({
          shortId: uploadedId,
          hasAudio: true,
          mode: 'recorded'
        }).catch(() => ({ savedCloud: false }));
        const savedTxt = (autoRes && autoRes.savedCloud) ? '보관함 자동 저장됨' : '이 기기 보관함에 기록됨';
        this.showPenchatInstantLinkBanner({
          mode: 'recorded',
          url: finalUrl,
          shortId: uploadedId,
          hasAudio: true,
          preserveChecks: true,
          title: `녹화 완료 · 링크 복사 및 ${savedTxt}`,
          subMeta: `${finalUrl.replace(/^https?:\/\//i, '')} · ${pageCnt}페이지 (${durSec}초)${expText ? ' · ' + expText : ''}`
        });
        this.syncPenchatMorePopoverUI();
      } else {
        await this._autoSaveCurrentPenchatBoardToVault({
          shortId: '',
          hasAudio: true,
          mode: 'recorded_no_link'
        }).catch(() => null);
        this.showPenchatInstantLinkBanner({
          mode: 'recorded_no_link',
          url: '',
          shortId: '',
          hasAudio: true,
          preserveChecks: true,
          title: isDailyExhausted
            ? '녹화 완료 · 오늘 무료 링크 한도를 모두 사용했습니다'
            : '녹화 완료 · 링크 업로드가 지연되었습니다',
          subMeta: `${pageCnt}페이지 원테이크 (${durSec}초) · PDF로 내보내거나 잠시 후 재발급하세요`
        });
        this.syncPenchatMorePopoverUI();
      }
    }

    async _withDetachedOneTakeSharedAudio(asyncTask) {
      if (this._isDetachingOneTakeSharedAudio) {
        return await asyncTask();
      }
      this._isDetachingOneTakeSharedAudio = true;
      const slidesRef = Array.isArray(this.lessonPlaylistSlides) ? this.lessonPlaylistSlides : [];
      const tempDetached = [];
      for (let i = 1; i < slidesRef.length; i++) {
        const aud = slidesRef[i] && slidesRef[i].audioSyncData;
        if (aud && aud._oneTakeSharedAudioFromSlide0) {
          tempDetached.push({ aud, url: aud.audioDataUrl, segs: aud.audioSegments });
          aud.audioDataUrl = '';
          aud.audioSegments = [{
            segUid: `ot_ref_${i}`,
            startMs: 0,
            endMs: aud.durationMs,
            durationMs: aud.durationMs,
            audioDataUrl: '',
            mimeType: aud.mimeType || 'audio/webm',
            nextSlideIdx: null,
            nextSlideStartMs: 0
          }];
        }
      }
      try {
        return await asyncTask();
      } finally {
        this._isDetachingOneTakeSharedAudio = false;
        tempDetached.forEach(item => {
          item.aud.audioDataUrl = item.url;
          item.aud.audioSegments = item.segs;
        });
        this._bindInMemoryOneTakeAudioRefs(slidesRef);
        const curSl = slidesRef[this.lessonPlaylistIndex || 0];
        if (curSl && curSl.audioSyncData) {
          this.audioSyncData = curSl.audioSyncData;
        }
      }
    }

    _bindInMemoryOneTakeAudioRefs(slidesArr) {
      if (!Array.isArray(slidesArr) || slidesArr.length < 2) return;
      const master = slidesArr[0] && slidesArr[0].audioSyncData;
      if (!master || !master.audioDataUrl) return;
      for (let i = 1; i < slidesArr.length; i++) {
        const sAud = slidesArr[i] && slidesArr[i].audioSyncData;
        if (sAud && sAud._oneTakeSharedAudioFromSlide0) {
          sAud.audioDataUrl = master.audioDataUrl;
          sAud.mimeType = master.mimeType || sAud.mimeType;
          if (Array.isArray(master.audioSegments) && master.audioSegments.length > 0) {
            sAud.audioSegments = master.audioSegments;
          }
        }
      }
    }

    // 리플레이 매 프레임 & 시크(Seek) 시 오디오를 끊지 않고 해당 시점(playMs)의 페이지로 0ms 전환!
    _syncOneTakeReplaySlideAt(playMs) {
      if (!this._isAudioReplayActive || !this.audioSyncData || !this.audioSyncData._isOneTakeGlobal) return;
      const pTimeline = this.audioSyncData.oneTakePageTimeline;
      if (!Array.isArray(pTimeline) || pTimeline.length === 0) return;
      if (!Array.isArray(this.lessonPlaylistSlides) || this.lessonPlaylistSlides.length <= 1) return;

      this._bindInMemoryOneTakeAudioRefs(this.lessonPlaylistSlides);

      let targetIdx = pTimeline[0].slideIdx || 0;
      for (let i = 0; i < pTimeline.length; i++) {
        const ev = pTimeline[i];
        if (ev && typeof ev.t === 'number' && ev.t <= playMs + 5) {
          if (typeof ev.slideIdx === 'number' && this.lessonPlaylistSlides[ev.slideIdx]) {
            targetIdx = ev.slideIdx;
          } else if (ev.slideUid) {
            const found = this.lessonPlaylistSlides.findIndex(s => s && s.slideUid === ev.slideUid);
            if (found >= 0) targetIdx = found;
          }
        } else if (ev && typeof ev.t === 'number' && ev.t > playMs + 5) {
          break;
        }
      }

      if (targetIdx !== this.lessonPlaylistIndex && this.lessonPlaylistSlides[targetIdx]) {
        const nextSlide = this.lessonPlaylistSlides[targetIdx];
        const prevApplyFlag = Boolean(this._isApplyingAudioTimelineState);
        this.lessonPlaylistIndex = targetIdx;
        this._isApplyingAudioTimelineState = true;
        try {
          this.deserializeFullSlideState(nextSlide);
        } finally {
          this._isApplyingAudioTimelineState = prevApplyFlag;
        }
        if (nextSlide.audioSyncData) {
          const expanded = (typeof this._expandAudioSyncData === 'function')
            ? this._expandAudioSyncData(JSON.parse(JSON.stringify(nextSlide.audioSyncData)))
            : JSON.parse(JSON.stringify(nextSlide.audioSyncData));
          const master0 = this.lessonPlaylistSlides[0] && this.lessonPlaylistSlides[0].audioSyncData;
          if (master0 && master0.audioDataUrl && expanded._oneTakeSharedAudioFromSlide0) {
            expanded.audioDataUrl = master0.audioDataUrl;
            expanded.mimeType = master0.mimeType || expanded.mimeType;
            if (Array.isArray(master0.audioSegments) && master0.audioSegments.length > 0) {
              expanded.audioSegments = master0.audioSegments;
            }
          }
          this.audioSyncData = expanded;
        }
        this._lastAppliedAudioStateObj = null;
        this._replayInkBakeKey = '';
        this._syncReplayStageLeftPageRailActiveIndex(targetIdx);
      }
    }

    _captureAudioWorkspaceKeyframe(forLive = false) {
      const kf = _origCaptureAudioWorkspaceKeyframe
        ? _origCaptureAudioWorkspaceKeyframe.call(this, forLive)
        : {};
      if (this._isPenchatMode && kf && typeof kf === 'object') {
        kf.pcStudioFloating = Boolean(this._isPenchatFloatingStudio);
        const hasLeftThumbRail = Boolean(
          this._isPenchatLandscapeLayout &&
          typeof document !== 'undefined' &&
          document.body &&
          document.body.classList.contains('pc-thumbs-open')
        );
        kf.pcLeftRailW = hasLeftThumbRail
          ? Math.max(72, Math.round(Number(this._lastPenchatChromeLeftPx) || 84))
          : 0;
      }
      return kf;
    }

    _getPenchatReplaySlidesArray() {
      if (
        this.isStudentAudioVideoOnlyMode &&
        this._viewerPkg &&
        Array.isArray(this._viewerPkg.playlistSlides) &&
        this._viewerPkg.playlistSlides.length > 0
      ) {
        return this._viewerPkg.playlistSlides;
      }
      if (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0) {
        return this.lessonPlaylistSlides;
      }
      if (this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides) && this._viewerPkg.playlistSlides.length > 0) {
        return this._viewerPkg.playlistSlides;
      }
      if (Array.isArray(this.lessonSlides) && this.lessonSlides.length > 0) {
        return this.lessonSlides;
      }
      return null;
    }

    _isPenchatFloatingStudioRecording(syncData = this.audioSyncData, kf = null) {
      if (!syncData || !syncData.initialState) return false;
      const effKf = kf || syncData.initialState;
      if (effKf && typeof effKf.pcStudioFloating === 'boolean') {
        return effKf.pcStudioFloating;
      }
      if (
        Array.isArray(syncData.timeline) &&
        syncData.timeline.some(ev => ev && (ev.uiBarId === 'inkFloatingToolbar' || ev.uiBarId === 'quickPillRemote'))
      ) {
        return true;
      }
      const { w, h } = this._getActiveAudioReplayStageSize(syncData);
      return Boolean(w >= 600 && w >= h * 0.85);
    }

    _getReplayStageLeftRailWidthPx() {
      if (!this._isPenchatMode || this._isStudentLiveViewerActive) return 0;
      if (typeof this._isFixedReplayStageActive !== 'function' || !this._isFixedReplayStageActive()) return 0;
      const slides = this._getPenchatReplaySlidesArray();
      if (!slides || slides.length < 2) return 0;

      // 슬라이드 전환 시에도 영상 프레임 가로세로 비율이 흔들리지 않도록 전체 슬라이드 중 기록된 좌측 레일 폭을 일관되게 적용
      let recordedRailW = null;
      for (let i = 0; i < slides.length; i++) {
        const sAud = slides[i] && slides[i].audioSyncData;
        const initKf = sAud && sAud.initialState;
        if (initKf && typeof initKf.pcLeftRailW === 'number') {
          if (recordedRailW === null || initKf.pcLeftRailW > recordedRailW) {
            recordedRailW = initKf.pcLeftRailW;
          }
        }
      }
      const curInit = this.audioSyncData && this.audioSyncData.initialState;
      if (recordedRailW === null && curInit && typeof curInit.pcLeftRailW === 'number') {
        recordedRailW = curInit.pcLeftRailW;
      }
      if (recordedRailW !== null) {
        return recordedRailW > 0 ? Math.round(recordedRailW) : 0;
      }

      // 구버전 원테이크 녹화본 또는 추가 답장 클립: 가로형 PC/패드 스테이지(2페이지 이상)인 경우 84px 좌측 레일 표시
      if (curInit) {
        return this._isPenchatFloatingStudioRecording(this.audioSyncData, curInit) ? 84 : 0;
      }
      const { w, h } = this._getActiveAudioReplayStageSize(this.audioSyncData);
      return (w >= 600 && w >= h * 0.85) ? 84 : 0;
    }

    _syncReplayStageLeftPageRailDOM(active = false, railW = 84) {
      if (typeof document === 'undefined') return;
      let railEl = document.getElementById('pcReplayPageRail');
      if (!active || !(railW > 0)) {
        if (railEl) {
          railEl.style.display = 'none';
        }
        if (document.body) {
          document.body.classList.remove('pc-replay-hide-studio-ink');
        }
        return;
      }

      const wsEl = document.querySelector('.main-workspace');
      if (!wsEl) return;
      if (!railEl) {
        railEl = document.createElement('aside');
        railEl.id = 'pcReplayPageRail';
        railEl.className = 'pc-replay-page-rail';
        railEl.setAttribute('aria-hidden', 'true');
        const stylusEl = document.getElementById('virtualStylusPen');
        if (stylusEl && stylusEl.parentElement === wsEl) {
          wsEl.insertBefore(railEl, stylusEl);
        } else {
          wsEl.appendChild(railEl);
        }
      }

      const slides = this._getPenchatReplaySlidesArray() || [];
      const total = Math.max(1, slides.length);
      railEl.style.left = `-${Math.round(railW)}px`;
      railEl.style.width = `${Math.round(railW)}px`;
      railEl.style.display = 'flex';

      const prevCount = Number(railEl.dataset.pageCount) || 0;
      if (prevCount !== total || railEl.children.length !== total) {
        railEl.dataset.pageCount = String(total);
        let html = '';
        for (let i = 0; i < total; i++) {
          html += `
            <div class="pc-replay-page-card" data-pc-slide-idx="${i}">
              <span class="pc-replay-page-num">${i + 1}</span>
            </div>
          `;
        }
        railEl.innerHTML = html;
      }
      this._syncReplayStageLeftPageRailActiveIndex();
    }

    _syncReplayStageLeftPageRailActiveIndex(explicitIdx = null) {
      if (typeof document === 'undefined') return;
      const railEl = document.getElementById('pcReplayPageRail');
      if (!railEl || railEl.style.display === 'none') return;
      const slides = this._getPenchatReplaySlidesArray();
      const total = slides ? slides.length : railEl.children.length;
      if (!(total > 0)) return;
      const rawIdx = (typeof explicitIdx === 'number')
        ? explicitIdx
        : (typeof this.lessonPlaylistIndex === 'number' ? this.lessonPlaylistIndex : (this._viewerSlideIdx || 0));
      const curIdx = Math.max(0, Math.min(total - 1, rawIdx));
      if (Number(railEl.dataset.activeIdx) === curIdx) return;
      railEl.dataset.activeIdx = String(curIdx);

      const cards = railEl.querySelectorAll('.pc-replay-page-card');
      cards.forEach((c, idx) => {
        const isAct = (idx === curIdx);
        c.classList.toggle('active', isAct);
        if (isAct) {
          try { c.scrollIntoView({ block: 'nearest' }); } catch (_) { }
        }
      });
    }

    _syncPenchatReplayStudioToolbarGuard(kf = null) {
      if (typeof document === 'undefined' || !document.body) return;
      const isReplayNow = Boolean(this._isAudioReplayActive || this.isStudentAudioVideoOnlyMode);
      if (!this._isPenchatMode || !isReplayNow) {
        document.body.classList.remove('pc-replay-hide-studio-ink');
        return;
      }
      const showStudioToolbar = this._isPenchatFloatingStudioRecording(this.audioSyncData, kf);
      document.body.classList.toggle('pc-replay-hide-studio-ink', !showStudioToolbar);
      if (!showStudioToolbar) {
        const inkEl = document.getElementById('inkFloatingToolbar');
        if (inkEl) inkEl.style.display = 'none';
        const pillEl = document.getElementById('quickPillRemote');
        if (pillEl) pillEl.style.display = 'none';
        const shapesEl = document.getElementById('inkShapesPopover');
        if (shapesEl) shapesEl.style.display = 'none';
      }
    }

    _applyAudioWorkspaceKeyframe(kf) {
      const res = _origApplyAudioWorkspaceKeyframe
        ? _origApplyAudioWorkspaceKeyframe.call(this, kf)
        : undefined;
      if (this._isPenchatMode && (this._isAudioReplayActive || this.isStudentAudioVideoOnlyMode)) {
        this._syncPenchatReplayStudioToolbarGuard(kf);
        this._syncReplayStageLeftPageRailActiveIndex();
      }
      return res;
    }

    _applyAudioTimelineStateAt(playMs) {
      const res = _origApplyAudioTimelineStateAt
        ? _origApplyAudioTimelineStateAt.call(this, playMs)
        : undefined;
      if (this._isPenchatMode && (this._isAudioReplayActive || this.isStudentAudioVideoOnlyMode)) {
        this._syncPenchatReplayStudioToolbarGuard(this._currentAppliedAudioKeyframe || null);
        this._syncReplayStageLeftPageRailActiveIndex();
      }
      return res;
    }

    async enterAudioLectureFromViewer(slideIdx = 0, mode = 'video', startMs = null, tapOptions = null) {
      if (this._isEnteringAudioLecture) return;
      if (typeof this._unlockAudioPlayerForMobileGesture === 'function') {
        this._unlockAudioPlayerForMobileGesture(true);
      }
      if (this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides)) {
        const slCurPre = this._viewerPkg.playlistSlides[slideIdx];
        const needsLazyHydrate = Boolean(
          typeof this._ensureCloudShareAudioLoaded === 'function' &&
          (this._viewerPkg._hasLazyAudio || (slCurPre && slCurPre.audioSyncData && slCurPre.audioSyncData._isLazyAudioStub))
        );
        if (needsLazyHydrate) {
          try {
            await this._ensureCloudShareAudioLoaded(this._viewerPkg);
          } catch (_) { }
        }
        const sl0 = this._viewerPkg.playlistSlides[0];
        const slCur = this._viewerPkg.playlistSlides[slideIdx];
        if (tapOptions && typeof tapOptions.strokeTStart === 'number') {
          startMs = this._resolvePenchatTapToHearSeekMs(slCur, slideIdx, tapOptions.strokeTStart);
        } else if (startMs === null && slideIdx > 0) {
          const pTimeline = (slCur && slCur.audioSyncData && slCur.audioSyncData.oneTakePageTimeline) ||
            (sl0 && sl0.audioSyncData && sl0.audioSyncData.oneTakePageTimeline);
          if (Array.isArray(pTimeline)) {
            const hitEv = pTimeline.find(ev => ev && ev.slideIdx === slideIdx);
            if (hitEv && typeof hitEv.t === 'number') {
              startMs = hitEv.t;
            }
          }
        }
      }
      return _origEnterAudioFromViewer.call(this, slideIdx, mode, startMs);
    }

    // =========================================================================
    // 3-B. 원테이크 통 녹화 '필기 터치 즉시 재생 ⇄ 완성 노트 복귀 (Tap-to-Hear)' 엔진
    // =========================================================================
    _getStudentEndingSlideContext() {
      const base = _origGetStudentEndingCtx
        ? _origGetStudentEndingCtx.apply(this, arguments)
        : { slides: null, total: 1, curIdx: 0, nextIdx: 1, hasNextNote: false, hasNextVideo: false };
      // 원테이크 통 녹화는 전체 슬라이드가 단일 연속 오디오를 공유하므로 종료 시 다음 슬라이드 중복 재생 대신 완성 노트로 깔끔하게 복귀
      if (this._isPenchatMode && this.audioSyncData && this.audioSyncData._isOneTakeGlobal) {
        return { ...base, hasNextVideo: false };
      }
      return base;
    }

    _resolvePenchatTapToHearSeekMs(slide, slideIdx, strokeTStart) {
      const rawT = Math.max(0, Math.round(Number(strokeTStart) || 0));
      let seekMs = Math.max(0, rawT - 280);

      // 페이지 전환 직후(0.28초 이내) 그은 첫 획을 터치했을 때 이전 페이지가 찰나 비치지 않도록 해당 페이지 진입 시각 이후로 안전 클램핑
      const pkgSlides = (this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides))
        ? this._viewerPkg.playlistSlides
        : null;
      const sl0 = pkgSlides && pkgSlides[0];
      const pTimeline = (slide && slide.audioSyncData && slide.audioSyncData.oneTakePageTimeline) ||
        (sl0 && sl0.audioSyncData && sl0.audioSyncData.oneTakePageTimeline);
      if (Array.isArray(pTimeline) && pTimeline.length > 0) {
        let activeEntryEv = null;
        for (let i = 0; i < pTimeline.length; i++) {
          const ev = pTimeline[i];
          if (!ev || typeof ev.t !== 'number') continue;
          if (ev.t <= rawT + 20) {
            activeEntryEv = ev;
          } else {
            break;
          }
        }
        if (activeEntryEv) {
          const sameIdx = (typeof activeEntryEv.slideIdx === 'number' && activeEntryEv.slideIdx === slideIdx);
          const sameUid = Boolean(slide && slide.slideUid && activeEntryEv.slideUid === slide.slideUid);
          if ((sameIdx || sameUid) && activeEntryEv.t > seekMs) {
            seekMs = Math.max(0, Math.round(activeEntryEv.t));
          }
        }
      }
      return seekMs;
    }

    _extractPenchatSlideAudioHotspots(slide) {
      if (!slide) return [];
      const effFilter = (this._viewerPkg && this._viewerPkg.exportFilter) || null;
      if (effFilter && (effFilter.includeInk === false || effFilter.includeAudio === false)) {
        return [];
      }

      const pkgSlides = (this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides))
        ? this._viewerPkg.playlistSlides
        : null;
      const sl0 = pkgSlides && pkgSlides[0];
      const hasSlideAudio = Boolean(
        (slide.audioSyncData && (Number(slide.audioSyncData.durationMs) > 0 || slide.audioSyncData._isLazyAudioStub)) ||
        (sl0 && sl0.audioSyncData && sl0.audioSyncData._isOneTakeGlobal && (Number(sl0.audioSyncData.durationMs) > 0 || sl0.audioSyncData._isLazyAudioStub))
      );
      if (!hasSlideAudio) return [];

      const pbd = slide.pdfPageBoardData || null;
      const sb = slide.viewerSmartBounds || null;
      const cacheSig = pbd
        ? `pdf|${pbd.mathW || 0}|${pbd.mathH || 0}|${pbd.centerX || 0}|${pbd.centerY || 0}`
        : (sb ? `sb|${sb.x || 0}|${sb.y || 0}|${sb.width || 0}|${sb.height || 0}` : 'raw');

      if (slide._cachedTapHotspots && slide._cachedTapHotspotsSig === cacheSig) {
        return slide._cachedTapHotspots;
      }

      let hObj = null;
      if (slide.historyJson) {
        try {
          hObj = (typeof slide.historyJson === 'string') ? JSON.parse(slide.historyJson) : slide.historyJson;
        } catch (_) {
          hObj = null;
        }
      }
      const rawStrokes = (hObj && Array.isArray(hObj.inkStrokes))
        ? hObj.inkStrokes
        : (Array.isArray(slide.inkStrokes) ? slide.inkStrokes : []);
      if (!rawStrokes.length) return [];

      const rawBoxes = [];
      const pushNormBox = (minNx, minNy, maxNx, maxNy, padX, padY, tStart, tEnd) => {
        if (!Number.isFinite(minNx) || !Number.isFinite(minNy) || !Number.isFinite(maxNx) || !Number.isFinite(maxNy)) return;
        if (maxNx < -0.02 || minNx > 1.02 || maxNy < -0.02 || minNy > 1.02) return;
        const x1 = Math.max(0.002, Math.min(0.975, minNx - padX));
        const y1 = Math.max(0.002, Math.min(0.975, minNy - padY));
        const x2 = Math.max(x1 + 0.028, Math.min(0.998, maxNx + padX));
        const y2 = Math.max(y1 + 0.028, Math.min(0.998, maxNy + padY));
        rawBoxes.push({
          nx: Number(x1.toFixed(4)),
          ny: Number(y1.toFixed(4)),
          nw: Number((x2 - x1).toFixed(4)),
          nh: Number((y2 - y1).toFixed(4)),
          tStart: Math.max(0, Math.round(tStart)),
          tEnd: Math.max(Math.round(tStart), Math.round(tEnd || tStart))
        });
      };

      if (pbd && pbd.mathW > 0 && pbd.mathH > 0) {
        // Case A: 문서 · 사진 · 스샷 · PDF 보드 (pbd 수학 좌표 -> 0..1 정규화 좌표 무오차 직결)
        const mw = Math.max(1e-4, Number(pbd.mathW));
        const mh = Math.max(1e-4, Number(pbd.mathH));
        const leftMX = (Number(pbd.centerX) || 0) - mw * 0.5;
        const topMY = (Number(pbd.centerY) || 0) + mh * 0.5;
        const toNormX = (mx) => (mx - leftMX) / mw;
        const toNormY = (my) => (topMY - my) / mh;

        for (let i = 0; i < rawStrokes.length; i++) {
          const st = rawStrokes[i];
          if (!st || typeof st.tStart !== 'number' || st.preExisting || st.isProblemStamp || st.isGraphStamp) continue;
          if (st.target && st.target !== 'graph' && !st.onPdfBoard) continue;

          let minNx = Infinity, minNy = Infinity, maxNx = -Infinity, maxNy = -Infinity;
          const expMath = (mx, my) => {
            if (!Number.isFinite(mx) || !Number.isFinite(my)) return;
            const nx = toNormX(mx);
            const ny = toNormY(my);
            if (nx < minNx) minNx = nx;
            if (ny < minNy) minNy = ny;
            if (nx > maxNx) maxNx = nx;
            if (ny > maxNy) maxNy = ny;
          };

          if (st.shape) {
            const sh = st.shape;
            if (sh.type === 'line' && sh.start && sh.end) {
              expMath(sh.start.x, sh.start.y);
              expMath(sh.end.x, sh.end.y);
            } else if (sh.type === 'circle' && sh.center) {
              const r = Math.abs(Number(sh.radius) || 0);
              expMath(sh.center.x - r, sh.center.y - r);
              expMath(sh.center.x + r, sh.center.y + r);
            } else if (sh.type === 'ellipse' && sh.center) {
              const rx = Math.abs(Number(sh.rx) || Number(sh.radius) || 0);
              const ry = Math.abs(Number(sh.ry) || Number(sh.radius) || 0);
              expMath(sh.center.x - rx, sh.center.y - ry);
              expMath(sh.center.x + rx, sh.center.y + ry);
            } else if (sh.type === 'rect' && sh.min && sh.max) {
              expMath(sh.min.x, sh.min.y);
              expMath(sh.max.x, sh.max.y);
            }
            if (Array.isArray(sh.pts)) {
              sh.pts.forEach(pt => pt && expMath(pt.x, pt.y));
            }
            if (sh.start) expMath(sh.start.x, sh.start.y);
            if (sh.end) expMath(sh.end.x, sh.end.y);
            if (sh.ctrl) expMath(sh.ctrl.x, sh.ctrl.y);
          }

          if (Array.isArray(st.points) && st.points.length > 0) {
            for (let k = 0; k < st.points.length; k++) {
              const pt = st.points[k];
              if (pt) expMath(pt.x, pt.y);
            }
          }

          const padPx = Math.max(10, (Number(st.size) || 3.4) * (st.isHighlighter ? 2.2 : 1.9));
          const padNx = Math.min(0.03, padPx / 960);
          const padNy = Math.min(0.03, padPx / Math.max(600, 960 * (mh / mw)));
          pushNormBox(minNx, minNy, maxNx, maxNy, padNx, padNy, st.tStart, st.tEnd);
        }
      } else {
        // Case B: 백지 보드 슬라이드 (board 좌표계 -> viewerSmartBounds 정규화)
        const bz = (hObj && Number(hObj.boardZoom) > 0) ? Number(hObj.boardZoom) : 1.0;
        const bOffX = (hObj && Number(hObj.boardZoomOffsetX)) || 0;
        const bOffY = (hObj && Number(hObj.boardZoomOffsetY)) || 0;
        const bPanX = (hObj && Number(hObj.boardPanX)) || 0;
        const bPanY = (hObj && Number(hObj.boardPanY)) || 0;
        const fallbackW = (slide._viewerBakedStageW >= 320 ? slide._viewerBakedStageW : 0) ||
          (hObj && Number(hObj.authorStageW) >= 320 ? Number(hObj.authorStageW) : 1280);
        const fallbackH = (slide._viewerBakedStageH >= 240 ? slide._viewerBakedStageH : 0) ||
          (hObj && Number(hObj.authorStageH) >= 240 ? Number(hObj.authorStageH) : 720);
        const cropX = (sb && Number.isFinite(sb.x)) ? sb.x : 0;
        const cropY = (sb && Number.isFinite(sb.y)) ? sb.y : 0;
        const cropW = Math.max(10, (sb && sb.width > 0) ? sb.width : fallbackW);
        const cropH = Math.max(10, (sb && sb.height > 0) ? sb.height : fallbackH);

        const toScrX = (bx) => bx * bz + bOffX + bPanX;
        const toScrY = (by) => by * bz + bOffY + bPanY;

        for (let i = 0; i < rawStrokes.length; i++) {
          const st = rawStrokes[i];
          if (!st || typeof st.tStart !== 'number' || st.preExisting || st.isProblemStamp || st.isGraphStamp) continue;
          if ((st.target || 'board') !== 'board') continue;

          let minNx = Infinity, minNy = Infinity, maxNx = -Infinity, maxNy = -Infinity;
          const expBoard = (bx, by) => {
            if (!Number.isFinite(bx) || !Number.isFinite(by)) return;
            const nx = (toScrX(bx) - cropX) / cropW;
            const ny = (toScrY(by) - cropY) / cropH;
            if (nx < minNx) minNx = nx;
            if (ny < minNy) minNy = ny;
            if (nx > maxNx) maxNx = nx;
            if (ny > maxNy) maxNy = ny;
          };

          if (st.shape) {
            const sh = st.shape;
            if (sh.type === 'line' && sh.start && sh.end) {
              expBoard(sh.start.x, sh.start.y);
              expBoard(sh.end.x, sh.end.y);
            } else if (sh.type === 'circle' && sh.center) {
              const r = Math.abs(Number(sh.radius) || 0);
              expBoard(sh.center.x - r, sh.center.y - r);
              expBoard(sh.center.x + r, sh.center.y + r);
            } else if (sh.type === 'ellipse' && sh.center) {
              const rx = Math.abs(Number(sh.rx) || Number(sh.radius) || 0);
              const ry = Math.abs(Number(sh.ry) || Number(sh.radius) || 0);
              expBoard(sh.center.x - rx, sh.center.y - ry);
              expBoard(sh.center.x + rx, sh.center.y + ry);
            } else if (sh.type === 'rect' && sh.min && sh.max) {
              expBoard(sh.min.x, sh.min.y);
              expBoard(sh.max.x, sh.max.y);
            }
            if (Array.isArray(sh.pts)) {
              sh.pts.forEach(pt => pt && expBoard(pt.x, pt.y));
            }
            if (sh.start) expBoard(sh.start.x, sh.start.y);
            if (sh.end) expBoard(sh.end.x, sh.end.y);
            if (sh.ctrl) expBoard(sh.ctrl.x, sh.ctrl.y);
          }

          if (Array.isArray(st.points) && st.points.length > 0) {
            for (let k = 0; k < st.points.length; k++) {
              const pt = st.points[k];
              if (pt) expBoard(pt.x, pt.y);
            }
          }

          const padPx = Math.max(12, (Number(st.size) || 3.4) * 2.0);
          pushNormBox(minNx, minNy, maxNx, maxNy, padPx / cropW, padPx / cropH, st.tStart, st.tEnd);
        }
      }

      // 연속해서 쓴 단어·메모 획(0.95초 이내 & 인접 좌표)은 하나의 깔끔한 터치 박스로 병합 (거대 테두리 박스는 단독 보존)
      rawBoxes.sort((a, b) => a.tStart - b.tStart);
      const merged = [];
      for (let i = 0; i < rawBoxes.length; i++) {
        const cur = rawBoxes[i];
        const prev = merged.length > 0 ? merged[merged.length - 1] : null;
        const prevIsHuge = prev && (prev.nw > 0.44 || prev.nh > 0.44);
        const curIsHuge = (cur.nw > 0.44 || cur.nh > 0.44);
        if (
          prev &&
          !prevIsHuge &&
          !curIsHuge &&
          Math.abs(cur.tStart - prev.tEnd) <= 950 &&
          cur.nx <= (prev.nx + prev.nw + 0.032) &&
          (cur.nx + cur.nw) >= (prev.nx - 0.032) &&
          cur.ny <= (prev.ny + prev.nh + 0.032) &&
          (cur.ny + cur.nh) >= (prev.ny - 0.032)
        ) {
          const minNx = Math.min(prev.nx, cur.nx);
          const minNy = Math.min(prev.ny, cur.ny);
          const maxNx = Math.max(prev.nx + prev.nw, cur.nx + cur.nw);
          const maxNy = Math.max(prev.ny + prev.nh, cur.ny + cur.nh);
          prev.nx = Number(minNx.toFixed(4));
          prev.ny = Number(minNy.toFixed(4));
          prev.nw = Number((maxNx - minNx).toFixed(4));
          prev.nh = Number((maxNy - minNy).toFixed(4));
          prev.tEnd = Math.max(prev.tEnd, cur.tEnd);
        } else {
          merged.push({ ...cur });
        }
      }

      try {
        Object.defineProperty(slide, '_cachedTapHotspots', { value: merged, writable: true, configurable: true, enumerable: false });
        Object.defineProperty(slide, '_cachedTapHotspotsSig', { value: cacheSig, writable: true, configurable: true, enumerable: false });
      } catch (_) {
        slide._cachedTapHotspots = merged;
        slide._cachedTapHotspotsSig = cacheSig;
      }
      return merged;
    }

    _renderSmartViewerHotspots(slide, idx) {
      const res = _origRenderViewerHotspots ? _origRenderViewerHotspots.apply(this, arguments) : undefined;
      if (!this._isPenchatMode) return res;

      const hotspotsEl = document.getElementById('smartNoteViewerHotspots');
      if (!hotspotsEl || !slide) return res;

      hotspotsEl.classList.remove('highlight-audio-strokes');
      const btnHintToggle = document.getElementById('btnViewerToggleStrokeHints');
      if (btnHintToggle) btnHintToggle.style.display = 'none';

      // 열람(view) 모드일 때만 필기 탭해서 듣기(Tap-to-Hear) 활성화 (필기·답장 작성 중 오작동 0%)
      if (this._pcReplyState && this._pcReplyState.active && this._pcReplyState.uiMode === 'reply') {
        return res;
      }

      const clips = (this._viewerPkg && Array.isArray(this._viewerPkg._penchatBoardClips))
        ? this._viewerPkg._penchatBoardClips
        : [];
      const selectedSeq = Number.isInteger(this._pcSelectedClipSeq) && this._pcSelectedClipSeq >= 1
        ? this._pcSelectedClipSeq
        : null;
      const maxAllowedSeq = selectedSeq !== null ? selectedSeq : Infinity;
      const combinedHotspots = [];

      // 1) 원본(시점 #1) 음성 핫스팟
      if (maxAllowedSeq >= 1) {
        const originHotspots = this._extractPenchatSlideAudioHotspots(slide);
        for (let i = 0; i < originHotspots.length; i++) {
          const hs = originHotspots[i];
          if (hs && typeof hs.tStart === 'number') {
            combinedHotspots.push({ ...hs, clipSeq: 1 });
          }
        }
      }

      // 2) 추가 적층된 멀티클립(시점 2..N) 음성 핫스팟 자동 추출·병합 (타임머신 시점 이하만 활성)
      for (let cIdx = 0; cIdx < clips.length; cIdx++) {
        const clip = clips[cIdx];
        if (!clip || clip.isOrigin || !(Number(clip.clipSeq) >= 2)) continue;
        if (clip.clipSeq > maxAllowedSeq || !clip.hasAudio) continue;
        const clipBoxes = this._extractAppendedClipSlideHotspots(clip, idx);
        for (let b = 0; b < clipBoxes.length; b++) {
          combinedHotspots.push(clipBoxes[b]);
        }
      }

      for (let i = 0; i < combinedHotspots.length; i++) {
        const ahs = combinedHotspots[i];
        if (!ahs || typeof ahs.tStart !== 'number') continue;
        const targetClipSeq = Number(ahs.clipSeq) || 1;
        const aBox = document.createElement('div');
        aBox.className = 'viewer-audio-stroke-hotspot';
        aBox.dataset.clipSeq = String(targetClipSeq);
        aBox.style.left = `${(ahs.nx * 100).toFixed(2)}%`;
        aBox.style.top = `${(ahs.ny * 100).toFixed(2)}%`;
        aBox.style.width = `${(ahs.nw * 100).toFixed(2)}%`;
        aBox.style.height = `${(ahs.nh * 100).toFixed(2)}%`;
        const secStr = this._formatPenchatCompactDuration(ahs.tStart, true);
        aBox.title = secStr ? `터치하여 이 필기 설명 듣기 (${secStr}~)` : '터치하여 이 필기 설명 듣기';
        aBox.onclick = (e) => {
          e.stopPropagation();
          this._closePenchatViewerPopovers();
          if (this._viewerSuppressHotspotClickUntil && performance.now() < this._viewerSuppressHotspotClickUntil) {
            return;
          }
          this.playPenchatViewerBoardClip(targetClipSeq, idx, ahs.tStart);
        };
        hotspotsEl.appendChild(aBox);
      }

      if (combinedHotspots.length > 0) {
        this._maybeShowTapToHearIntroCue();
      }
      return res;
    }

    _extractAppendedClipSlideHotspots(clip, slideIdx) {
      if (!clip || !clip.hasAudio || !Array.isArray(clip.strokes)) return [];
      const rawBoxes = [];
      for (let i = 0; i < clip.strokes.length; i++) {
        const st = clip.strokes[i];
        if (!st || Number(st.slideIdx) !== Number(slideIdx)) continue;
        if (st.preExistingInClip || typeof st.tStart !== 'number') continue;
        if (!Array.isArray(st.points) || st.points.length < 2) continue;
        let minNx = Infinity, minNy = Infinity, maxNx = -Infinity, maxNy = -Infinity;
        for (let k = 0; k < st.points.length; k++) {
          const pt = st.points[k];
          if (!pt || !Number.isFinite(pt.nx) || !Number.isFinite(pt.ny)) continue;
          if (pt.nx < minNx) minNx = pt.nx;
          if (pt.ny < minNy) minNy = pt.ny;
          if (pt.nx > maxNx) maxNx = pt.nx;
          if (pt.ny > maxNy) maxNy = pt.ny;
        }
        if (!Number.isFinite(minNx) || !Number.isFinite(minNy)) continue;
        const pad = st.tool === 'hl' ? 0.022 : 0.016;
        const x1 = Math.max(0.002, Math.min(0.972, minNx - pad));
        const y1 = Math.max(0.002, Math.min(0.972, minNy - pad));
        const x2 = Math.max(x1 + 0.032, Math.min(0.998, maxNx + pad));
        const y2 = Math.max(y1 + 0.032, Math.min(0.998, maxNy + pad));
        rawBoxes.push({
          clipSeq: clip.clipSeq,
          nx: Number(x1.toFixed(4)),
          ny: Number(y1.toFixed(4)),
          nw: Number((x2 - x1).toFixed(4)),
          nh: Number((y2 - y1).toFixed(4)),
          tStart: Math.max(0, Math.round(st.tStart)),
          tEnd: Math.max(Math.round(st.tStart), Math.round(st.tEnd || st.tStart))
        });
      }
      rawBoxes.sort((a, b) => a.tStart - b.tStart);
      const merged = [];
      for (let i = 0; i < rawBoxes.length; i++) {
        const cur = rawBoxes[i];
        const prev = merged.length > 0 ? merged[merged.length - 1] : null;
        const prevIsHuge = prev && (prev.nw > 0.44 || prev.nh > 0.44);
        const curIsHuge = (cur.nw > 0.44 || cur.nh > 0.44);
        if (
          prev &&
          !prevIsHuge &&
          !curIsHuge &&
          Math.abs(cur.tStart - prev.tEnd) <= 950 &&
          cur.nx <= (prev.nx + prev.nw + 0.032) &&
          (cur.nx + cur.nw) >= (prev.nx - 0.032) &&
          cur.ny <= (prev.ny + prev.nh + 0.032) &&
          (cur.ny + cur.nh) >= (prev.ny - 0.032)
        ) {
          const minNx = Math.min(prev.nx, cur.nx);
          const minNy = Math.min(prev.ny, cur.ny);
          const maxNx = Math.max(prev.nx + prev.nw, cur.nx + cur.nw);
          const maxNy = Math.max(prev.ny + prev.nh, cur.ny + cur.nh);
          prev.nx = Number(minNx.toFixed(4));
          prev.ny = Number(minNy.toFixed(4));
          prev.nw = Number((maxNx - minNx).toFixed(4));
          prev.nh = Number((maxNy - minNy).toFixed(4));
          prev.tEnd = Math.max(prev.tEnd, cur.tEnd);
        } else {
          merged.push({ ...cur });
        }
      }
      return merged;
    }

    _maybeShowTapToHearIntroCue(forceFromGate = false) {
      if (!this._viewerPkg) return;
      const overlay = document.getElementById('smartNoteViewerOverlay');
      const gate = document.getElementById('viewerFullscreenGate');
      const isGateOpen = Boolean(
        !forceFromGate &&
        ((gate && gate.style.display !== 'none') ||
          (overlay && overlay.classList.contains('viewer-entry-gate-active')))
      );
      if (isGateOpen) return;

      if (this._viewerPkg._tapToHearIntroShown) return;
      this._viewerPkg._tapToHearIntroShown = true;

      const hotspotsEl = document.getElementById('smartNoteViewerHotspots');
      if (hotspotsEl && hotspotsEl.querySelector('.viewer-audio-stroke-hotspot')) {
        hotspotsEl.classList.remove('is-intro-pulse');
        void hotspotsEl.offsetWidth;
        hotspotsEl.classList.add('is-intro-pulse');
        if (this._tapIntroPulseTimer) clearTimeout(this._tapIntroPulseTimer);
        this._tapIntroPulseTimer = setTimeout(() => {
          hotspotsEl.classList.remove('is-intro-pulse');
        }, 1350);
      }
    }

    _formatPenchatCompactDuration(durationMs, allowZeroSec = false) {
      const ms = Number(durationMs) || 0;
      if (!allowZeroSec && ms <= 0) return '';
      const totalSec = allowZeroSec
        ? Math.max(0, Math.round(ms / 1000))
        : Math.max(1, Math.round(ms / 1000));
      const mm = Math.floor(totalSec / 60);
      const ss = String(totalSec % 60).padStart(2, '0');
      return `${mm}:${ss}`;
    }

    // 본 프로그램과 100% 동일한 문서 한 화면 맞춤(Contain Fit) + 마우스 휠 상시 줌 + 60%~350% 줌아웃 허용
    _calcSmartViewerFitSize(iw, ih, viewport = null, slide = null) {
      if (!this._isPenchatMode) {
        return _origCalcSmartViewerFitSize
          ? _origCalcSmartViewerFitSize.apply(this, arguments)
          : { displayW: 800, displayH: 600, minZoom: 1.0, isWidthFitScrollable: false };
      }
      const m = this._getSmartViewerViewportMetrics(viewport);
      const isNarrow = m.rawW <= 600 || m.rawH <= 480;
      const padX = isNarrow ? 16 : 56;
      const padY = isNarrow ? 96 : 132;
      const vw = Math.max(180, m.rawW - padX);
      const vh = Math.max(160, m.rawH - padY);
      const safeW = Math.max(1, iw || 1000);
      const safeH = Math.max(1, ih || 700);
      const fitScale = Math.min(vw / safeW, vh / safeH);
      const displayW = Math.max(2, Math.round((safeW * fitScale) / 2) * 2);
      const displayH = Math.max(2, Math.round((safeH * fitScale) / 2) * 2);
      return {
        displayW,
        displayH,
        minZoom: 0.6,
        isWidthFitScrollable: false
      };
    }

    // 본 프로그램처럼 빈 공간 탭이나 3초 유휴 시에도 플로팅 아일랜드·필기바가 사라지지 않고 안정 고정
    toggleSmartViewerImmersiveMode(forceState = null, requestNativeFs = false) {
      if (this._isPenchatMode) {
        const overlay = document.getElementById('smartNoteViewerOverlay');
        if (overlay) overlay.classList.remove('viewer-immersive-fullscreen');
        if (typeof this._clearSmartViewerAutoHide === 'function') {
          this._clearSmartViewerAutoHide(false);
        }
        if (requestNativeFs) {
          const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
          if (!isFs) {
            const docEl = document.documentElement;
            const req = docEl && (docEl.requestFullscreen || docEl.webkitRequestFullscreen);
            if (typeof req === 'function') {
              try {
                const p = req.call(docEl);
                if (p && typeof p.catch === 'function') p.catch(() => { });
              } catch (_) { }
            }
          }
        }
        return;
      }
      return _origToggleSmartViewerImmersiveMode
        ? _origToggleSmartViewerImmersiveMode.apply(this, arguments)
        : undefined;
    }

    setSmartViewerZoom(nextZoom, focalClientX = null, focalClientY = null) {
      const res = _origSetSmartViewerZoom
        ? _origSetSmartViewerZoom.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode) {
        this._syncPenchatViewerZoomLabels();
      }
      return res;
    }

    _syncPenchatViewerZoomLabels() {
      const z = Number(this._viewerZoom) || 1.0;
      const pct = `${Math.round(z * 100)}%`;
      const isDirty = Math.abs(z - 1.0) > 0.025 || Math.abs(this._viewerPanX || 0) > 12 || Math.abs(this._viewerPanY || 0) > 12;
      ['btnPcVZoomResetBar', 'btnPcVZoomResetPill', 'btnPcVZoomResetLocked'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.textContent = pct;
          el.classList.toggle('active', isDirty);
        }
      });
      const flBtn = document.getElementById('btnPcVFloatingZoomReset');
      const flLbl = document.getElementById('lblPcVFloatingZoomPct');
      if (flBtn && flLbl) {
        flLbl.textContent = pct;
        const isViewMode = !this._pcReplyState || this._pcReplyState.uiMode !== 'reply';
        const isLocked = Boolean(this._viewerPkg && this._viewerPkg._penchatBoardMeta && this._viewerPkg._penchatBoardMeta.isLocked);
        const hasAudio = Boolean(this._pcLatestViewerAudioInfo && this._pcLatestViewerAudioInfo.hasAudio);
        const showLockedDock = isLocked && !hasAudio;
        flBtn.classList.toggle('show', Boolean(isDirty && isViewMode && !showLockedDock));
      }
    }

    _canRequestNativeBrowserFullscreen() {
      if (typeof document === 'undefined' || typeof navigator === 'undefined') return false;
      const ua = String(navigator.userAgent || '');
      const maxTp = Number(navigator.maxTouchPoints) || 0;
      const isIPhone = !(/iPad/i.test(ua) || (/Macintosh/i.test(ua) && maxTp > 1)) && /iPhone|iPod/i.test(ua);
      if (isIPhone) return false;
      const docEl = document.documentElement;
      return Boolean(docEl && typeof (docEl.requestFullscreen || docEl.webkitRequestFullscreen) === 'function');
    }

    // 1단계 첫 화면: 디지털 명함이 설정된 보드이거나 전체화면 진입이 필요한 첫 열람 시 웰컴 게이트 표출
    _shouldShowPenchatEntryFullscreenGate(pkg = this._viewerPkg) {
      if (!pkg || typeof window === 'undefined' || typeof document === 'undefined') return false;
      if (pkg._pcGateDismissedOnce) return false;
      if (pkg._isPromoBannerDraftPreview) return true;

      const validBanner = (typeof this._getValidViewerPromoBanner === 'function')
        ? this._getValidViewerPromoBanner(pkg)
        : null;
      if (validBanner) return true;

      const isPureLocalNoLink = Boolean(
        !this._resolvePenchatViewerBoardShortId(pkg) &&
        typeof this._isSmartViewerLocalPreviewPkg === 'function' &&
        this._isSmartViewerLocalPreviewPkg(pkg)
      );
      if (isPureLocalNoLink) return false;

      if (document.fullscreenElement || document.webkitFullscreenElement) return false;
      return this._canRequestNativeBrowserFullscreen();
    }

    _resolvePenchatViewerBoardShortId(pkg = this._viewerPkg) {
      if (!pkg) return '';
      if (pkg._penchatShareShortId && /^s[a-z0-9]{10,32}$/.test(String(pkg._penchatShareShortId))) {
        return String(pkg._penchatShareShortId);
      }
      if (pkg._isPromoBannerDraftPreview) return '';
      if (pkg.id && /^s[a-z0-9]{10,32}$/.test(String(pkg.id))) {
        return String(pkg.id);
      }
      if (this._pendingRestoringShortId && /^s[a-z0-9]{10,32}$/.test(String(this._pendingRestoringShortId))) {
        return String(this._pendingRestoringShortId);
      }
      if (typeof window !== 'undefined' && window.location) {
        const m = String(window.location.search || '').match(/(?:\?|&)s=(s[a-z0-9]{10,32})(?:&|$)/);
        if (m && m[1]) return m[1];
      }
      return '';
    }

    _getOriginBoardAudioInfo(pkg = this._viewerPkg, curIdx = 0) {
      const empty = { hasAudio: false, durationMs: 0, targetSlideIdx: 0, startMs: 0, clipSeq: 1 };
      if (!pkg || !Array.isArray(pkg.playlistSlides) || !pkg.playlistSlides.length) return empty;
      const effFilter = pkg.exportFilter || null;
      if (effFilter && effFilter.includeAudio === false) return empty;

      const backupSlides = Array.isArray(pkg._pcOriginSlidesBackup) ? pkg._pcOriginSlidesBackup : null;
      const slides = pkg.playlistSlides;
      const getAud = (i) => {
        if (backupSlides && backupSlides[i] && backupSlides[i].audioSyncData) {
          return backupSlides[i].audioSyncData;
        }
        return slides[i] && slides[i].audioSyncData;
      };

      const aud0 = getAud(0);
      if (aud0 && aud0._isOneTakeGlobal && (Number(aud0.durationMs) > 0 || aud0._isLazyAudioStub)) {
        const pTimeline = aud0.oneTakePageTimeline;
        let firstSlideIdx = 0;
        if (Array.isArray(pTimeline) && pTimeline.length > 0 && typeof pTimeline[0].slideIdx === 'number') {
          firstSlideIdx = Math.max(0, Math.min(slides.length - 1, pTimeline[0].slideIdx));
        }
        return {
          hasAudio: true,
          durationMs: Number(aud0.durationMs) || 0,
          targetSlideIdx: firstSlideIdx,
          startMs: 0,
          clipSeq: 1
        };
      }

      const safeIdx = Math.max(0, Math.min(slides.length - 1, Number(curIdx) || 0));
      const curAud = getAud(safeIdx);
      if (curAud && (Number(curAud.durationMs) > 0 || curAud._isLazyAudioStub)) {
        return {
          hasAudio: true,
          durationMs: Number(curAud.durationMs) || 0,
          targetSlideIdx: safeIdx,
          startMs: 0,
          clipSeq: 1
        };
      }
      for (let i = 0; i < slides.length; i++) {
        const sAud = getAud(i);
        if (sAud && (Number(sAud.durationMs) > 0 || sAud._isLazyAudioStub)) {
          return {
            hasAudio: true,
            durationMs: Number(sAud.durationMs) || 0,
            targetSlideIdx: i,
            startMs: 0,
            clipSeq: 1
          };
        }
      }
      return empty;
    }

    _getPenchatViewerClipAudioInfo(pkg, clip, curIdx = 0) {
      if (!clip || !clip.hasAudio) return null;
      if (clip.isOrigin || Number(clip.clipSeq) === 1) {
        const orig = this._getOriginBoardAudioInfo(pkg, curIdx);
        return orig && orig.hasAudio ? orig : null;
      }
      const slidesLen = (pkg && Array.isArray(pkg.playlistSlides)) ? pkg.playlistSlides.length : 1;
      let startSlideIdx = 0;
      if (Array.isArray(clip.pageTimeline) && clip.pageTimeline.length > 0 && typeof clip.pageTimeline[0].slideIdx === 'number') {
        startSlideIdx = Math.max(0, Math.min(slidesLen - 1, clip.pageTimeline[0].slideIdx));
      } else if (Array.isArray(clip.strokes) && clip.strokes.length > 0) {
        startSlideIdx = Math.max(0, Math.min(slidesLen - 1, Number(clip.strokes[0].slideIdx) || 0));
      }
      return {
        hasAudio: true,
        durationMs: Number(clip.durationMs) || 0,
        targetSlideIdx: startSlideIdx,
        startMs: 0,
        clipSeq: clip.clipSeq
      };
    }

    _getPenchatViewerLatestAudioInfo(pkg = this._viewerPkg, curIdx = this._viewerSlideIdx || 0) {
      const clips = (pkg && Array.isArray(pkg._penchatBoardClips)) ? pkg._penchatBoardClips : null;
      if (clips && clips.length > 0) {
        if (Number.isInteger(this._pcSelectedClipSeq) && this._pcSelectedClipSeq >= 1) {
          const selClip = clips.find((c) => c && Number(c.clipSeq) === this._pcSelectedClipSeq);
          const selInfo = this._getPenchatViewerClipAudioInfo(pkg, selClip, curIdx);
          if (selInfo && selInfo.hasAudio) return selInfo;
        }
        for (let i = clips.length - 1; i >= 0; i--) {
          const c = clips[i];
          const info = this._getPenchatViewerClipAudioInfo(pkg, c, curIdx);
          if (info && info.hasAudio) return info;
        }
        return { hasAudio: false, durationMs: 0, targetSlideIdx: 0, startMs: 0, clipSeq: 1 };
      }
      return this._getOriginBoardAudioInfo(pkg, curIdx);
    }

    _ensurePenchatViewerPkgClipModel(pkg = this._viewerPkg) {
      if (!pkg || !Array.isArray(pkg.playlistSlides) || !pkg.playlistSlides.length) return;
      if (!Array.isArray(pkg._pcOriginSlidesBackup)) {
        pkg._pcOriginSlidesBackup = pkg.playlistSlides.map((sl) => ({
          historyJson: typeof sl.historyJson === 'string'
            ? sl.historyJson
            : (sl.historyJson ? JSON.stringify(sl.historyJson) : ''),
          audioSyncData: sl.audioSyncData ? this._fastCloneSlideValue(sl.audioSyncData) : null
        }));
      }

      const validBanner = typeof this._getValidViewerPromoBanner === 'function'
        ? this._getValidViewerPromoBanner(pkg)
        : null;
      const originOwnerName = (validBanner && (validBanner.badgeText || validBanner.orgText))
        ? String(validBanner.badgeText || validBanner.orgText).trim()
        : '작성자';
      const originAudio = this._getOriginBoardAudioInfo(pkg, 0);
      const prevOrigin = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips[0] : null;
      const originClip = {
        clipSeq: 1,
        isOrigin: true,
        visible: prevOrigin ? (prevOrigin.visible !== false) : true,
        authorName: originOwnerName,
        memoText: originAudio.hasAudio ? '원본 보드 · 음성 설명' : '원본 보드',
        title: originAudio.hasAudio ? `${originOwnerName} (원본)` : `${originOwnerName} (원본)`,
        color: '#dc2626',
        hasAudio: Boolean(originAudio.hasAudio),
        durationMs: Number(originAudio.durationMs) || 0
      };

      if (!Array.isArray(pkg._penchatBoardClips) || pkg._penchatBoardClips.length === 0) {
        pkg._penchatBoardClips = [originClip];
      } else {
        pkg._penchatBoardClips[0] = originClip;
      }
      if (!pkg._penchatBoardMeta) {
        pkg._penchatBoardMeta = { isLocked: false };
      }
    }

    _restoreViewerPkgBaselineAfterClipReplay(pkg = this._viewerPkg) {
      if (!pkg || !Array.isArray(pkg.playlistSlides) || !Array.isArray(pkg._pcOriginSlidesBackup)) return;
      if (!pkg._pcReplayMutatedSlides) return;
      for (let i = 0; i < pkg.playlistSlides.length; i++) {
        const sl = pkg.playlistSlides[i];
        const bk = pkg._pcOriginSlidesBackup[i];
        if (!sl || !bk) continue;
        sl.historyJson = bk.historyJson;
        sl.audioSyncData = bk.audioSyncData ? this._fastCloneSlideValue(bk.audioSyncData) : null;
        sl._cachedTapHotspots = null;
        sl._cachedTapHotspotsSig = '';
      }
      if (typeof this._bindInMemoryOneTakeAudioRefs === 'function') {
        this._bindInMemoryOneTakeAudioRefs(pkg.playlistSlides);
      }
      pkg._pcReplayMutatedSlides = false;
    }

    _convertNormClipStrokeToSlideNative(slide, normStroke, asPreExisting = false, isLaser = false) {
      if (!slide || !normStroke || !Array.isArray(normStroke.points) || normStroke.points.length < 2) return null;
      let hObj = null;
      if (slide.historyJson) {
        try {
          hObj = typeof slide.historyJson === 'string' ? JSON.parse(slide.historyJson) : slide.historyJson;
        } catch (_) { hObj = null; }
      }
      const pbd = slide.pdfPageBoardData || null;
      const isTimed = !asPreExisting && !normStroke.preExistingInClip && typeof normStroke.tStart === 'number';
      const mappedPts = [];
      const wRatio = Number(normStroke.widthNorm) > 0 ? Number(normStroke.widthNorm) : (normStroke.tool === 'hl' ? 0.026 : 0.0052);
      const nativePenSize = normStroke.tool === 'hl'
        ? 18
        : Math.max(1.8, Math.min(8.5, Number((wRatio * 640).toFixed(1))));

      if (pbd && Number(pbd.mathW) > 0 && Number(pbd.mathH) > 0) {
        const mw = Math.max(1e-4, Number(pbd.mathW));
        const mh = Math.max(1e-4, Number(pbd.mathH));
        const leftMX = (Number(pbd.centerX) || 0) - mw * 0.5;
        const topMY = (Number(pbd.centerY) || 0) + mh * 0.5;
        for (let i = 0; i < normStroke.points.length; i++) {
          const pt = normStroke.points[i];
          if (!pt || !Number.isFinite(pt.nx) || !Number.isFinite(pt.ny)) continue;
          const item = {
            x: Number((leftMX + pt.nx * mw).toFixed(4)),
            y: Number((topMY - pt.ny * mh).toFixed(4)),
            p: typeof pt.p === 'number' ? pt.p : 0.5
          };
          if (isTimed && typeof pt.t === 'number') item.t = Math.max(0, Math.round(pt.t));
          mappedPts.push(item);
        }
        if (mappedPts.length < 2) return null;
        if (isLaser) {
          const tS = Math.max(0, Math.round(Number(normStroke.tStart) || 0));
          const tE = Math.max(tS + 80, Math.round(Number(normStroke.tEnd) || tS + 80));
          return {
            id: normStroke.id || `cls_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            target: 'graph',
            onPdfBoard: true,
            color: '#dc2626',
            size: 3.6,
            tStart: tS,
            tEnd: tE,
            holdUntil: tE + 950,
            points: mappedPts
          };
        }
        const isHl = normStroke.tool === 'hl';
        const out = {
          id: normStroke.id || `cst_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          target: 'graph',
          onPdfBoard: true,
          color: normStroke.color || '#2563eb',
          size: nativePenSize,
          opacity: isHl ? 0.36 : 1,
          isHighlighter: isHl,
          isDashed: Boolean(normStroke.dashed && !isHl),
          penStyle: isHl ? 'highlighter' : 'ballpen',
          preExisting: !isTimed,
          points: mappedPts
        };
        if (isTimed) {
          out.tStart = Math.max(0, Math.round(normStroke.tStart));
          out.tEnd = Math.max(out.tStart, Math.round(normStroke.tEnd || out.tStart));
        }
        return out;
      }

      const sb = slide.viewerSmartBounds || null;
      const bz = (hObj && Number(hObj.boardZoom) > 0) ? Number(hObj.boardZoom) : 1.0;
      const bOffX = (hObj && Number(hObj.boardZoomOffsetX)) || 0;
      const bOffY = (hObj && Number(hObj.boardZoomOffsetY)) || 0;
      const bPanX = (hObj && Number(hObj.boardPanX)) || 0;
      const bPanY = (hObj && Number(hObj.boardPanY)) || 0;
      const fallbackW = (slide._viewerBakedStageW >= 320 ? slide._viewerBakedStageW : 0) ||
        (hObj && Number(hObj.authorStageW) >= 320 ? Number(hObj.authorStageW) : 1280);
      const fallbackH = (slide._viewerBakedStageH >= 240 ? slide._viewerBakedStageH : 0) ||
        (hObj && Number(hObj.authorStageH) >= 240 ? Number(hObj.authorStageH) : 720);
      const cropX = (sb && Number.isFinite(sb.x)) ? sb.x : 0;
      const cropY = (sb && Number.isFinite(sb.y)) ? sb.y : 0;
      const cropW = Math.max(10, (sb && sb.width > 0) ? sb.width : fallbackW);
      const cropH = Math.max(10, (sb && sb.height > 0) ? sb.height : fallbackH);

      for (let i = 0; i < normStroke.points.length; i++) {
        const pt = normStroke.points[i];
        if (!pt || !Number.isFinite(pt.nx) || !Number.isFinite(pt.ny)) continue;
        const scrX = cropX + pt.nx * cropW;
        const scrY = cropY + pt.ny * cropH;
        const item = {
          x: Number(((scrX - bOffX - bPanX) / bz).toFixed(2)),
          y: Number(((scrY - bOffY - bPanY) / bz).toFixed(2)),
          p: typeof pt.p === 'number' ? pt.p : 0.5
        };
        if (isTimed && typeof pt.t === 'number') item.t = Math.max(0, Math.round(pt.t));
        mappedPts.push(item);
      }
      if (mappedPts.length < 2) return null;
      if (isLaser) {
        const tS = Math.max(0, Math.round(Number(normStroke.tStart) || 0));
        const tE = Math.max(tS + 80, Math.round(Number(normStroke.tEnd) || tS + 80));
        return {
          id: normStroke.id || `cls_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          target: 'board',
          onPdfBoard: false,
          color: '#dc2626',
          size: 3.6,
          tStart: tS,
          tEnd: tE,
          holdUntil: tE + 950,
          points: mappedPts
        };
      }
      const isHl = normStroke.tool === 'hl';
      const out = {
        id: normStroke.id || `cst_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        target: 'board',
        onPdfBoard: false,
        color: normStroke.color || '#2563eb',
        size: nativePenSize,
        opacity: isHl ? 0.36 : 1,
        isHighlighter: isHl,
        isDashed: Boolean(normStroke.dashed && !isHl),
        penStyle: isHl ? 'highlighter' : 'ballpen',
        preExisting: !isTimed,
        points: mappedPts
      };
      if (isTimed) {
        out.tStart = Math.max(0, Math.round(normStroke.tStart));
        out.tEnd = Math.max(out.tStart, Math.round(normStroke.tEnd || out.tStart));
      }
      return out;
    }

    async _prepareViewerPkgForClipReplay(pkg, targetClipSeq) {
      if (!pkg || !Array.isArray(pkg.playlistSlides)) return false;
      this._ensurePenchatViewerPkgClipModel(pkg);
      this._restoreViewerPkgBaselineAfterClipReplay(pkg);

      const seq = Math.max(1, Math.floor(Number(targetClipSeq) || 1));
      if (seq === 1) {
        if (typeof this._ensureCloudShareAudioLoaded === 'function' && pkg._hasLazyAudio) {
          try {
            await this._ensureCloudShareAudioLoaded(pkg);
            for (let i = 0; i < pkg.playlistSlides.length; i++) {
              if (pkg._pcOriginSlidesBackup && pkg._pcOriginSlidesBackup[i] && pkg.playlistSlides[i] && pkg.playlistSlides[i].audioSyncData) {
                pkg._pcOriginSlidesBackup[i].audioSyncData = this._fastCloneSlideValue(pkg.playlistSlides[i].audioSyncData);
              }
            }
          } catch (_) { }
        }
        if (typeof this._bindInMemoryOneTakeAudioRefs === 'function') {
          this._bindInMemoryOneTakeAudioRefs(pkg.playlistSlides);
        }
        return true;
      }

      const clips = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];
      const targetClip = clips.find((c) => c && Number(c.clipSeq) === seq);
      if (!targetClip || !targetClip.hasAudio) return false;

      if (!targetClip._cachedAudioDataUrl) {
        if (targetClip.inlineAudioDataUrl) {
          targetClip._cachedAudioDataUrl = targetClip.inlineAudioDataUrl;
        } else if (targetClip._hasLazyClipAudio) {
          const sid = this._resolvePenchatViewerBoardShortId(pkg) || targetClip.shortId;
          const audMap = await this.hydratePenchatBoardClipAudio(sid, seq, targetClip._audioChunkCount || 1).catch(() => null);
          if (audMap && audMap.audioDataUrl) {
            targetClip._cachedAudioDataUrl = audMap.audioDataUrl;
            targetClip.audioMimeType = audMap.mimeType || targetClip.audioMimeType || 'audio/webm';
          }
        }
      }
      if (!targetClip._cachedAudioDataUrl) return false;

      const totalDurMs = Math.max(500, Number(targetClip.durationMs) || 1000);
      const mimeType = targetClip.audioMimeType || 'audio/webm';
      const masterAudioUrl = targetClip._cachedAudioDataUrl;
      const masterSegs = [{
        segUid: `clip_${seq}_seg`,
        startMs: 0,
        endMs: totalDurMs,
        durationMs: totalDurMs,
        audioDataUrl: masterAudioUrl,
        mimeType,
        nextSlideIdx: null,
        nextSlideStartMs: 0
      }];

      const defaultStartSlide = (Array.isArray(targetClip.strokes) && targetClip.strokes.length > 0)
        ? Math.max(0, Math.min(pkg.playlistSlides.length - 1, Number(targetClip.strokes[0].slideIdx) || 0))
        : 0;
      const pageTimeline = (Array.isArray(targetClip.pageTimeline) && targetClip.pageTimeline.length > 0)
        ? targetClip.pageTimeline.map((ev) => ({
          t: Math.max(0, Math.round(Number(ev.t) || 0)),
          slideIdx: Math.max(0, Math.min(pkg.playlistSlides.length - 1, Number(ev.slideIdx) || 0)),
          slideUid: ev.slideUid || ''
        }))
        : [{ t: 0, slideIdx: defaultStartSlide, slideUid: (pkg.playlistSlides[defaultStartSlide] && pkg.playlistSlides[defaultStartSlide].slideUid) || '' }];

      for (let sIdx = 0; sIdx < pkg.playlistSlides.length; sIdx++) {
        const sl = pkg.playlistSlides[sIdx];
        const bk = pkg._pcOriginSlidesBackup && pkg._pcOriginSlidesBackup[sIdx];
        if (!sl) continue;

        let hObj = {};
        const baseJson = bk ? bk.historyJson : sl.historyJson;
        if (baseJson) {
          try {
            hObj = JSON.parse(typeof baseJson === 'string' ? baseJson : JSON.stringify(baseJson));
          } catch (_) { hObj = {}; }
        }
        const mergedStrokes = Array.isArray(hObj.inkStrokes)
          ? hObj.inkStrokes.map((st, k) => {
            if (!st) return null;
            const clone = { ...st, preExisting: true };
            if (!clone.id) clone.id = `orig_${sIdx}_${k}`;
            delete clone.tStart;
            delete clone.tEnd;
            return clone;
          }).filter(Boolean)
          : [];

        for (let cIdx = 0; cIdx < clips.length; cIdx++) {
          const c = clips[cIdx];
          if (!c || c.isOrigin || !(Number(c.clipSeq) >= 2) || c.clipSeq > seq) continue;
          if (c.clipSeq < seq && c.visible === false) continue;
          const isPrior = c.clipSeq < seq;
          if (Array.isArray(c.strokes)) {
            for (let k = 0; k < c.strokes.length; k++) {
              const ns = c.strokes[k];
              if (!ns || Number(ns.slideIdx) !== sIdx) continue;
              const conv = this._convertNormClipStrokeToSlideNative(sl, ns, isPrior, false);
              if (conv) mergedStrokes.push(conv);
            }
          }
        }

        const slideLasers = [];
        if (Array.isArray(targetClip.laserStrokes)) {
          for (let k = 0; k < targetClip.laserStrokes.length; k++) {
            const ls = targetClip.laserStrokes[k];
            if (!ls || Number(ls.slideIdx) !== sIdx) continue;
            const convLs = this._convertNormClipStrokeToSlideNative(sl, ls, false, true);
            if (convLs) slideLasers.push(convLs);
          }
        }

        hObj.inkStrokes = mergedStrokes;
        sl.historyJson = JSON.stringify(hObj);
        sl.audioSyncData = {
          version: '1.2',
          sessionId: targetClip.createdAt || Date.now(),
          createdAt: targetClip.createdAt || Date.now(),
          stageW: (hObj && Number(hObj.authorStageW)) || 1280,
          stageH: (hObj && Number(hObj.authorStageH)) || 800,
          durationMs: totalDurMs,
          mimeType,
          audioDataUrl: sIdx === 0 ? masterAudioUrl : '',
          audioSegments: sIdx === 0 ? masterSegs : [{
            segUid: `clip_${seq}_ref_${sIdx}`,
            startMs: 0,
            endMs: totalDurMs,
            durationMs: totalDurMs,
            audioDataUrl: '',
            mimeType,
            nextSlideIdx: null,
            nextSlideStartMs: 0
          }],
          _isOneTakeGlobal: true,
          _oneTakeSharedAudioFromSlide0: sIdx > 0,
          oneTakePageTimeline: pageTimeline,
          initialState: null,
          finalState: null,
          timeline: [],
          laserStrokes: slideLasers,
          erasedStrokes: []
        };
      }

      this._bindInMemoryOneTakeAudioRefs(pkg.playlistSlides);
      pkg._pcReplayMutatedSlides = true;
      return true;
    }

    async playPenchatViewerBoardClip(clipSeq = 1, preferredSlideIdx = null, strokeTStart = null) {
      if (!this._viewerPkg || this._isEnteringAudioLecture) return;
      this._closePenchatViewerPopovers();
      this._stopPenchatReplyPreviewAudio();
      if (this._pcReplyState && this._pcReplyState.recActive) {
        await this.togglePenchatViewerReplyMic();
      }
      if (this._pcReplyState && this._pcReplyState.uiMode === 'reply') {
        this._pcReplyState.tool = 'pan';
      }
      if (typeof this._unlockAudioPlayerForMobileGesture === 'function') {
        this._unlockAudioPlayerForMobileGesture(true);
      }

      const pkg = this._viewerPkg;
      pkg._pcGateDismissedOnce = true;
      const seq = Math.max(1, Math.floor(Number(clipSeq) || 1));
      const ok = await this._prepareViewerPkgForClipReplay(pkg, seq);
      if (!ok) {
        this._showPenchatViewerActionToast({ text: '음성 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.' });
        return;
      }

      const slides = pkg.playlistSlides || [];
      let targetSlideIdx = (typeof preferredSlideIdx === 'number' && preferredSlideIdx >= 0 && preferredSlideIdx < slides.length)
        ? preferredSlideIdx
        : 0;
      let startMs = 0;

      if (typeof strokeTStart === 'number') {
        const slCur = slides[targetSlideIdx] || slides[0];
        startMs = this._resolvePenchatTapToHearSeekMs(slCur, targetSlideIdx, strokeTStart);
      } else if (preferredSlideIdx === null) {
        const sl0 = slides[0];
        const pTimeline = sl0 && sl0.audioSyncData && sl0.audioSyncData.oneTakePageTimeline;
        if (Array.isArray(pTimeline) && pTimeline.length > 0 && typeof pTimeline[0].slideIdx === 'number') {
          targetSlideIdx = Math.max(0, Math.min(slides.length - 1, pTimeline[0].slideIdx));
        }
      }

      return _origEnterAudioFromViewer.call(this, targetSlideIdx, 'video', startMs);
    }

    _closePenchatViewerPopovers() {
      ['pcViewerMenuPopover', 'pcViewerBizPopover', 'pcViewerPenSubPop', 'pcViewerShapeSubPop', 'pcViewerMobileColorPop'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('show');
      });
      const btnBiz = document.getElementById('btnPcViewerBizChip');
      if (btnBiz) btnBiz.classList.remove('is-open');
    }

    _initPenchatViewerCollabSession(pkg) {
      this._stopPenchatReplyMicResources();
      this._stopPenchatReplyPreviewAudio();
      this._ensurePenchatViewerPkgClipModel(pkg);
      const clips = Array.isArray(pkg && pkg._penchatBoardClips) ? pkg._penchatBoardClips : [{}];
      const autoColor = PENCHAT_COLLAB_AUTO_COLORS[clips.length % PENCHAT_COLLAB_AUTO_COLORS.length];
      let savedInkUiMode = 'bar';
      try {
        savedInkUiMode = localStorage.getItem('pc_viewer_ink_ui_mode_v1') === 'pill' ? 'pill' : 'bar';
      } catch (_) { }

      this._pcSelectedClipSeq = null;
      this._pcReplyState = {
        active: true,
        uiMode: 'view', // 'view' (평소 확인·듣기) | 'reply' (필기·답장 작성)
        submitting: false,
        inkUiMode: savedInkUiMode,
        pillMods: {
          tools: true,
          shapes: false,
          zoom: true,
          color: true,
          extra: false
        },
        tool: 'pan',
        shapeKind: 'rect',
        hasPickedShape: false,
        widthNorm: 0.0052,
        dashed: false,
        color: autoColor,
        strokes: [],
        redoStack: [],
        laserStrokes: [],
        liveLasers: [],
        pageTimeline: [],
        curStroke: null,
        curShapePreview: null,
        curLaser: null,
        drawing: false,
        recStartedOnce: false,
        recActive: false,
        recAccumMs: 0,
        recSegStartPerf: 0,
        recTimerId: null,
        finalizedAudio: null,
        previewAudioEl: null,
        isPreviewPlaying: false,
        mediaStream: null,
        mediaRecorder: null,
        audioChunks: [],
        audioMimeType: 'audio/webm',
        mockAudioDataUrl: ''
      };
    }

    _getPenchatViewerClipVisualState(clipSeq) {
      const st = this._pcReplyState;
      const isView = !st || st.uiMode !== 'reply';
      const sel = (isView && Number.isInteger(this._pcSelectedClipSeq) && this._pcSelectedClipSeq >= 1)
        ? this._pcSelectedClipSeq
        : null;
      if (sel === null) {
        return { alpha: 1.0, highlight: false };
      }
      if (clipSeq > sel) {
        return { alpha: 0.0, highlight: false };
      }
      if (clipSeq === sel) {
        return { alpha: 1.0, highlight: true };
      }
      return { alpha: 0.25, highlight: false };
    }

    _getClipEditedSlideIndices(pkg, clip) {
      const slides = (pkg && Array.isArray(pkg.playlistSlides)) ? pkg.playlistSlides : [];
      const maxLen = slides.length || 1;
      if (!clip) return [];
      if (clip.isOrigin || Number(clip.clipSeq) === 1) {
        const res = [];
        for (let i = 0; i < slides.length; i++) {
          const sl = slides[i];
          const bk = pkg._pcOriginSlidesBackup && pkg._pcOriginSlidesBackup[i];
          const hRaw = bk ? bk.historyJson : (sl && sl.historyJson);
          if (hRaw) {
            try {
              const hObj = typeof hRaw === 'string' ? JSON.parse(hRaw) : hRaw;
              if (Array.isArray(hObj.inkStrokes) && hObj.inkStrokes.some((s) => s && !s.isProblemStamp && !s.isGraphStamp)) {
                res.push(i);
              }
            } catch (_) { }
          }
        }
        if (res.length > 0) return res;
        const aud = this._getOriginBoardAudioInfo(pkg, 0);
        if (aud && aud.hasAudio && typeof aud.targetSlideIdx === 'number') return [aud.targetSlideIdx];
        return [0];
      }
      const set = new Set();
      if (Array.isArray(clip.strokes)) {
        clip.strokes.forEach((s) => {
          if (s && Number.isFinite(Number(s.slideIdx))) {
            const idx = Math.max(0, Math.min(maxLen - 1, Number(s.slideIdx)));
            set.add(idx);
          }
        });
      }
      if (set.size === 0 && Array.isArray(clip.pageTimeline) && clip.pageTimeline.length > 0) {
        const p0 = Math.max(0, Math.min(maxLen - 1, Number(clip.pageTimeline[0].slideIdx) || 0));
        set.add(p0);
      }
      return Array.from(set).sort((a, b) => a - b);
    }

    togglePenchatViewerTurnSnapshot(seq, playAudioDirectly = false) {
      this._closePenchatViewerPopovers();
      const pkg = this._viewerPkg;
      if (!pkg) return;
      const targetSeq = Math.max(1, Math.floor(Number(seq) || 1));
      const clips = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];
      const clip = clips.find((c) => c && Number(c.clipSeq) === targetSeq);

      if (playAudioDirectly && clip && clip.hasAudio) {
        this._pcSelectedClipSeq = targetSeq;
        this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
        this.playPenchatViewerBoardClip(targetSeq, null, null);
        return;
      }

      if (this._pcSelectedClipSeq === targetSeq) {
        this._pcSelectedClipSeq = null;
      } else {
        this._pcSelectedClipSeq = targetSeq;
        if (clip) {
          const editedSlides = this._getClipEditedSlideIndices(pkg, clip);
          const curIdx = this._viewerSlideIdx || 0;
          if (editedSlides.length > 0 && !editedSlides.includes(curIdx)) {
            this.switchSmartViewerSlide(editedSlides[0]);
          }
        }
      }

      const curIdx = this._viewerSlideIdx || 0;
      this._syncPenchatViewerDietChrome(pkg, curIdx);
      if (pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
        this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
      }
    }

    _renderPenchatViewerTurnStrip(pkg = this._viewerPkg) {
      const box = document.getElementById('pcViewerTurnIsland');
      if (!box) return;
      const clips = Array.isArray(pkg && pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];
      const st = this._pcReplyState;
      const isReply = Boolean(st && st.uiMode === 'reply');
      const isPromoDraft = Boolean(pkg && pkg._isPromoBannerDraftPreview);

      // 90% 첫 전달 보드(시점 1개뿐)이거나 답장 필기 중일 때는 상단 시점 바를 완전히 숨겨 클린 화면 유지!
      if (clips.length <= 1 || isReply || isPromoDraft) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
      }

      box.style.display = 'inline-flex';
      box.innerHTML = '';
      clips.forEach((c) => {
        if (!c) return;
        const seq = Number(c.clipSeq) || 1;
        const isAct = this._pcSelectedClipSeq === seq;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pc-v-turn-chip' + (isAct ? ' active' : '');
        btn.dataset.turnSeq = String(seq);

        const dot = document.createElement('span');
        dot.className = 'pc-v-turn-dot';
        dot.style.background = c.color || '#dc2626';
        btn.appendChild(dot);

        const num = document.createElement('span');
        num.textContent = String(seq);
        btn.appendChild(num);

        if (c.hasAudio) {
          const playIco = document.createElement('span');
          playIco.className = 'pc-v-turn-play-ico';
          playIco.textContent = '▶';
          playIco.title = `#${seq} 시점 음성 설명 바로 재생`;
          playIco.onclick = (ev) => {
            ev.stopPropagation();
            this.togglePenchatViewerTurnSnapshot(seq, true);
          };
          btn.appendChild(playIco);
        }

        btn.title = `${seq}번째 업데이트 시점 보기 (다시 누르면 최신 전체 보기)`;
        btn.onclick = () => this.togglePenchatViewerTurnSnapshot(seq, false);
        box.appendChild(btn);
      });
    }

    _applyOriginLayerVisibilityToStage(pkg = this._viewerPkg, slideIdx = this._viewerSlideIdx || 0) {
      const stageEl = document.getElementById('smartNoteViewerStage');
      const imgEl = document.getElementById('smartNoteViewerImg');
      const paperCv = document.getElementById('smartNoteViewerPaperCanvas');
      const inkCv = document.getElementById('smartNoteViewerInkCanvas');
      const hiResCv = document.getElementById('smartNoteViewerPdfHiResCanvas');
      if (!imgEl || !pkg || !Array.isArray(pkg.playlistSlides)) return;
      const slide = pkg.playlistSlides[slideIdx];
      if (!slide) return;

      const { alpha: originAlpha } = this._getPenchatViewerClipVisualState(1);

      if (stageEl) {
        stageEl.style.backgroundColor = (slide._viewerIsLightTheme === false) ? '#18181b' : '#ffffff';
      }

      if (paperCv) paperCv.style.opacity = '1';
      if (hiResCv) hiResCv.style.opacity = '1';
      if (imgEl.dataset.pcBakedOriginSrc) {
        const restoreSrc = slide._viewerBlobUrl || slide.viewerSnapshotDataUrl || imgEl.dataset.pcBakedOriginSrc;
        if (restoreSrc && imgEl.src !== restoreSrc) imgEl.src = restoreSrc;
        delete imgEl.dataset.pcBakedOriginSrc;
      }
      imgEl.style.opacity = '1';

      if (inkCv && slide._viewerUsesVectorInk) {
        inkCv.style.opacity = String(originAlpha);
      } else if (inkCv) {
        inkCv.style.opacity = '1';
      }
    }

    _syncPenchatViewerDietChrome(pkg = this._viewerPkg, idx = this._viewerSlideIdx || 0) {
      if (!this._isPenchatMode) return;
      const overlay = document.getElementById('smartNoteViewerOverlay');
      if (!overlay) return;

      this._ensurePenchatViewerPkgClipModel(pkg);
      if (!this._pcReplyState || !this._pcReplyState.active) {
        this._initPenchatViewerCollabSession(pkg);
      }

      const st = this._pcReplyState;
      const slides = (pkg && Array.isArray(pkg.playlistSlides)) ? pkg.playlistSlides : [];
      const total = slides.length || 1;
      const boardShortId = this._resolvePenchatViewerBoardShortId(pkg);
      const isPromoDraft = Boolean(pkg && pkg._isPromoBannerDraftPreview);
      const isLocalPreview = Boolean(
        pkg && !boardShortId && typeof this._isSmartViewerLocalPreviewPkg === 'function' && this._isSmartViewerLocalPreviewPkg(pkg)
      );
      const isLocked = Boolean(pkg && pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked);
      if (isLocked && st) {
        if (st.uiMode === 'reply') st.uiMode = 'view';
        st.tool = 'pan';
      }
      const isReplyMode = Boolean(!isLocked && !isPromoDraft && st && st.uiMode === 'reply');
      const isDrawingTool = Boolean(isReplyMode && st.tool && st.tool !== 'pan');
      const isNarrowMobile = typeof window !== 'undefined' && window.innerWidth <= 600;
      if (isNarrowMobile && st && st.inkUiMode === 'pill') {
        st.inkUiMode = 'bar';
      }

      const shouldThumbsOpen = (this._pcViewerManualThumbPref !== undefined && this._pcViewerManualThumbPref !== null)
        ? Boolean(this._pcViewerManualThumbPref && total > 1)
        : (total >= 2 && (typeof window === 'undefined' || window.innerWidth > 640));

      const prevThumbsOpen = overlay.classList.contains('pc-viewer-thumbs-open');
      overlay.classList.toggle('pc-viewer-single-page', total <= 1);
      overlay.classList.toggle('pc-viewer-local-preview', isLocalPreview);
      overlay.classList.toggle('pc-viewer-board-locked', isLocked);
      overlay.classList.toggle('pc-viewer-reply-mode', isReplyMode);
      overlay.classList.toggle('pc-viewer-draw-active', isDrawingTool);
      overlay.classList.toggle('pc-viewer-thumbs-open', shouldThumbsOpen && !isPromoDraft);

      if (prevThumbsOpen !== (shouldThumbsOpen && !isPromoDraft) && typeof this._invalidateSmartViewerViewportMetrics === 'function') {
        this._invalidateSmartViewerViewportMetrics();
        requestAnimationFrame(() => {
          if (typeof this.fitSmartViewerStageToScreen === 'function' && overlay.style.display !== 'none') {
            this.fitSmartViewerStageToScreen(false, null, { preserveViewState: true });
          }
        });
      }

      // 1) 상단 좌측: 평소 [☰ | 명함 배지] + [●1▶ · ●2 · ●3▶ 시점 바], 답장 중엔 심플 페이지 토글만 노출 (모바일 1줄 보장)
      const topLeftMain = document.getElementById('pcViewerTopLeftMain');
      const replyPageIsland = document.getElementById('pcViewerReplyPageIsland');
      const lblReplySlideCnt = document.getElementById('lblPcVReplySlideCounter');
      if (topLeftMain) topLeftMain.style.display = isReplyMode ? 'none' : 'inline-flex';
      if (replyPageIsland) {
        replyPageIsland.style.display = (isReplyMode && total > 1) ? 'inline-flex' : 'none';
        if (lblReplySlideCnt) lblReplySlideCnt.textContent = `${Math.min(total, idx + 1)} / ${total}`;
      }

      // 좌상단 메뉴 내 생성자 전용 잠금 행 & 로컬 미리보기 편집 복귀 행
      const isBoardOwner = Boolean(pkg && pkg._pcIsBoardOwner && boardShortId);
      const btnMenuLock = document.getElementById('btnPcVMenuLock');
      const sepMenuLock = document.getElementById('sepPcVMenuLock');
      const lblMenuLock = document.getElementById('lblPcVMenuLock');
      if (btnMenuLock) {
        btnMenuLock.style.display = isBoardOwner ? 'flex' : 'none';
        if (sepMenuLock) sepMenuLock.style.display = isBoardOwner ? 'block' : 'none';
        if (lblMenuLock) lblMenuLock.textContent = isLocked ? '보드 잠금 해제' : '보드 마감 잠금';
      }
      const btnMenuBackEdit = document.getElementById('btnPcVMenuBackEdit');
      if (btnMenuBackEdit) {
        btnMenuBackEdit.style.display = (isLocalPreview || Boolean(this._pcFinishHubState)) ? 'flex' : 'none';
      }
      const tagPdfPages = document.getElementById('lblPcVMenuPdfTag');
      if (tagPdfPages) tagPdfPages.textContent = `${total}p`;

      this._syncPenchatViewerTopLeftBizUI(pkg, isReplyMode);
      this._renderPenchatViewerTurnStrip(pkg);

      // 2) 상단 우측: 평소([1/N ▾] [⛶] / 마감 시 [🔒 마감됨][📄 PDF]) ⇄ 답장 중([취소] [● 음성 / 녹음중 / ▶미리듣기] [✓ 올리기])
      const topRight = document.getElementById('pcViewerTopRightIsland');
      if (topRight) {
        const hasViewItems = Boolean(total > 1 || isLocked || !isNarrowMobile || isLocalPreview || (pkg && (pkg._openedFromFinishHub || pkg._openedFromCloudVault)));
        topRight.style.display = (isReplyMode || hasViewItems) ? 'inline-flex' : 'none';
      }

      const viewCluster = document.getElementById('pcViewerTopRightViewCluster');
      const replyCluster = document.getElementById('pcViewerTopRightReplyCluster');
      if (viewCluster) viewCluster.style.display = isReplyMode ? 'none' : 'inline-flex';
      if (replyCluster) replyCluster.style.display = isReplyMode ? 'inline-flex' : 'none';

      const btnThumbToggle = document.getElementById('btnPcVThumbToggle');
      const lblSlideCnt = document.getElementById('lblPcVSlideCounter');
      if (btnThumbToggle) {
        btnThumbToggle.style.display = total > 1 ? 'inline-flex' : 'none';
        if (lblSlideCnt) lblSlideCnt.textContent = `${Math.min(total, idx + 1)} / ${total}`;
      }

      const lockedGrp = document.getElementById('pcViewerLockedGroup');
      if (lockedGrp) lockedGrp.classList.toggle('show', !isReplyMode && isLocked);

      const btnClosePreview = document.getElementById('btnPcVClosePreview');
      if (btnClosePreview) {
        btnClosePreview.style.display = (!isReplyMode && (isLocalPreview || Boolean(pkg && (pkg._openedFromFinishHub || pkg._openedFromCloudVault)))) ? 'inline-flex' : 'none';
      }

      // 3) 하단 바: 평소 확인·듣기 캡슐([▶ 설명 듣기] [✏️ 필기 · 답장]) ⇄ 답장 시 기기별 필기바 / 96px 미니 리모컨
      const clips = Array.isArray(pkg && pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];
      const audioInfo = this._getPenchatViewerLatestAudioInfo(pkg, idx);
      this._pcLatestViewerAudioInfo = audioInfo;

      const viewCapsule = document.getElementById('pcViewerBottomViewCapsule');
      const btnBottomPlay = document.getElementById('btnPcVBottomListen');
      const lblBottomPlay = document.getElementById('lblPcVBottomListen');
      const btnEnterReply = document.getElementById('btnPcVEnterReply');
      const bottomBar = document.getElementById('pcViewerBottomInkBar');
      const miniPill = document.getElementById('pcViewerMiniPillRemote');
      const lockedZoom = document.getElementById('pcViewerLockedZoomDock');

      if (btnBottomPlay && lblBottomPlay) {
        if (audioInfo && audioInfo.hasAudio) {
          const timeTxt = this._formatPenchatCompactDuration(audioInfo.durationMs, false);
          const prefix = clips.length >= 2 ? `#${audioInfo.clipSeq || 1} 설명 듣기` : '설명 듣기';
          lblBottomPlay.textContent = timeTxt ? `${prefix} ${timeTxt}` : prefix;
          btnBottomPlay.style.display = 'inline-flex';
        } else {
          btnBottomPlay.style.display = 'none';
        }
      }
      if (btnEnterReply) {
        btnEnterReply.style.display = isLocked ? 'none' : 'inline-flex';
      }

      if (isPromoDraft) {
        if (viewCapsule) viewCapsule.style.display = 'none';
        if (bottomBar) bottomBar.style.display = 'none';
        if (miniPill) miniPill.classList.remove('show');
        if (lockedZoom) lockedZoom.classList.remove('show');
      } else if (isReplyMode) {
        if (viewCapsule) viewCapsule.style.display = 'none';
        if (lockedZoom) lockedZoom.classList.remove('show');
        const usePill = Boolean(!isNarrowMobile && st && st.inkUiMode === 'pill');
        if (bottomBar) bottomBar.style.display = usePill ? 'none' : 'inline-flex';
        if (miniPill) miniPill.classList.toggle('show', usePill);
      } else {
        if (bottomBar) bottomBar.style.display = 'none';
        if (miniPill) miniPill.classList.remove('show');
        const hasViewButtons = Boolean((audioInfo && audioInfo.hasAudio) || !isLocked);
        if (viewCapsule) viewCapsule.style.display = hasViewButtons ? 'inline-flex' : 'none';
        if (lockedZoom) lockedZoom.classList.toggle('show', isLocked && !hasViewButtons);
      }

      this._syncPenchatReplyToolbarUI();
      this._syncPenchatViewerZoomLabels();
      this._applyOriginLayerVisibilityToStage(pkg, idx);
      this._paintPenchatCollabCanvas();
      this._refreshPenchatViewerThumbnails(pkg, idx);
    }

    _syncPenchatViewerTopLeftBizUI(pkg = this._viewerPkg, forceHide = false) {
      const wrap = document.getElementById('pcViewerBizChipWrap');
      const sep = document.getElementById('sepPcViewerBiz');
      const btn = document.getElementById('btnPcViewerBizChip');
      const avatar = document.getElementById('lblPcVBizAvatar');
      const titleEl = document.getElementById('lblPcVBizTitle');
      const pop = document.getElementById('pcViewerBizPopover');
      const popMount = document.getElementById('pcViewerBizCardMount');
      if (!wrap || !btn) return;

      const validBanner = (!forceHide && typeof this._getValidViewerPromoBanner === 'function')
        ? this._getValidViewerPromoBanner(pkg)
        : null;
      if (!validBanner) {
        wrap.style.display = 'none';
        if (sep) sep.style.display = 'none';
        if (pop) pop.classList.remove('show');
        return;
      }

      wrap.style.display = 'inline-flex';
      if (sep) sep.style.display = 'block';
      btn.className = `pc-v-biz-inline-btn theme-${validBanner.theme || 'slate'}`;
      const seed = String(validBanner.badgeText || validBanner.orgText || 'P').trim();
      if (avatar) avatar.textContent = Array.from(seed)[0] || 'P';
      if (titleEl) {
        titleEl.textContent = validBanner.badgeText || validBanner.orgText || '담당자';
      }
      if (popMount && typeof this._renderPromoBannerPillDOM === 'function') {
        popMount.innerHTML = '';
        popMount.appendChild(this._renderPromoBannerPillDOM(validBanner, 'floating'));
      }
    }

    _refreshPenchatViewerThumbnails(pkg = this._viewerPkg, curIdx = this._viewerSlideIdx || 0) {
      const rail = document.getElementById('pcViewerThumbRail');
      const overlay = document.getElementById('smartNoteViewerOverlay');
      if (!rail || !overlay || !overlay.classList.contains('pc-viewer-thumbs-open')) return;
      const slides = (pkg && Array.isArray(pkg.playlistSlides)) ? pkg.playlistSlides : [];
      if (slides.length <= 1) {
        rail.innerHTML = '';
        return;
      }

      const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
      if (rail.children.length !== slides.length) {
        rail.innerHTML = '';
        slides.forEach((_, i) => {
          const card = document.createElement('div');
          card.className = 'pc-thumb-card' + (i === curIdx ? ' active' : '');
          card.onclick = (e) => {
            e.stopPropagation();
            this._closePenchatViewerPopovers();
            if (i !== (this._viewerSlideIdx || 0)) {
              this.switchSmartViewerSlide(i);
            }
          };
          const cv = document.createElement('canvas');
          cv.className = 'pc-thumb-canvas';
          cv.width = Math.round(66 * dpr);
          cv.height = Math.round(46 * dpr);
          const num = document.createElement('span');
          num.className = 'pc-thumb-num';
          num.textContent = String(i + 1);
          const turnDot = document.createElement('span');
          turnDot.className = 'pc-thumb-turn-dot';
          card.appendChild(cv);
          card.appendChild(num);
          card.appendChild(turnDot);
          rail.appendChild(card);
        });
      }

      if (!this._pcViewerThumbImgMap) this._pcViewerThumbImgMap = new Map();
      const clips = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];
      const { alpha: originAlpha } = this._getPenchatViewerClipVisualState(1);
      const selectedClip = (Number.isInteger(this._pcSelectedClipSeq) && this._pcSelectedClipSeq >= 1)
        ? clips.find((c) => c && Number(c.clipSeq) === this._pcSelectedClipSeq)
        : null;
      const selectedEditedSlides = selectedClip ? this._getClipEditedSlideIndices(pkg, selectedClip) : [];
      const draftStrokes = (this._pcReplyState && Array.isArray(this._pcReplyState.strokes)) ? this._pcReplyState.strokes : [];

      Array.from(rail.children).forEach((card, sIdx) => {
        card.classList.toggle('active', sIdx === curIdx);
        const turnDotEl = card.querySelector('.pc-thumb-turn-dot');
        if (turnDotEl) {
          if (selectedClip && selectedEditedSlides.includes(sIdx)) {
            turnDotEl.style.display = 'block';
            turnDotEl.style.background = selectedClip.color || '#2563eb';
          } else {
            turnDotEl.style.display = 'none';
          }
        }
        const cv = card.querySelector('canvas');
        if (!cv) return;
        const g = cv.getContext('2d');
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        const W = 66, H = 46;
        g.fillStyle = '#e7e7e9';
        g.fillRect(0, 0, W, H);

        const sl = slides[sIdx];
        const paperSrcCv = sl && sl._viewerPaperCanvas && sl._viewerPaperCanvas.width > 4 && sl._viewerPaperCanvas.height > 4
          ? sl._viewerPaperCanvas
          : null;
        const srcUrl = (sl && (sl._viewerBlobUrl || sl.viewerSnapshotDataUrl || (sl.pdfPageBoardData && sl.pdfPageBoardData.dataUrl))) || '';

        let docRect = { x: 4, y: 3, w: W - 8, h: H - 6 };
        if (paperSrcCv) {
          const sc = Math.min((W - 4) / paperSrcCv.width, (H - 4) / paperSrcCv.height);
          const dw = paperSrcCv.width * sc;
          const dh = paperSrcCv.height * sc;
          docRect = { x: (W - dw) * 0.5, y: (H - dh) * 0.5, w: dw, h: dh };
          g.drawImage(paperSrcCv, docRect.x, docRect.y, docRect.w, docRect.h);
          if (originAlpha > 0.01 && sl._viewerUsesVectorInk && sIdx === curIdx) {
            const liveInkCv = document.getElementById('smartNoteViewerInkCanvas');
            if (liveInkCv && liveInkCv.width > 4 && liveInkCv.height > 4) {
              g.save();
              g.globalAlpha = originAlpha;
              g.drawImage(liveInkCv, docRect.x, docRect.y, docRect.w, docRect.h);
              g.restore();
            }
          }
        } else if (srcUrl && srcUrl !== '__SAME_AS_PDF_BOARD__') {
          let im = this._pcViewerThumbImgMap.get(srcUrl);
          if (!im) {
            im = new Image();
            this._pcViewerThumbImgMap.set(srcUrl, im);
            im.onload = () => this._refreshPenchatViewerThumbnails(this._viewerPkg, this._viewerSlideIdx || 0);
            im.src = srcUrl;
          }
          if (im.complete && im.naturalWidth > 0 && im.naturalHeight > 0) {
            const sc = Math.min((W - 4) / im.naturalWidth, (H - 4) / im.naturalHeight);
            const dw = im.naturalWidth * sc;
            const dh = im.naturalHeight * sc;
            docRect = { x: (W - dw) * 0.5, y: (H - dh) * 0.5, w: dw, h: dh };
            g.drawImage(im, docRect.x, docRect.y, docRect.w, docRect.h);
          } else {
            g.fillStyle = '#ffffff';
            g.fillRect(docRect.x, docRect.y, docRect.w, docRect.h);
          }
        } else {
          g.fillStyle = '#ffffff';
          g.fillRect(docRect.x, docRect.y, docRect.w, docRect.h);
        }

        const drawMiniNorm = (st, alphaMult = 1.0) => {
          if (!st || alphaMult <= 0.01 || Number(st.slideIdx) !== sIdx || !Array.isArray(st.points) || st.points.length < 2) return;
          g.save();
          g.strokeStyle = st.color || '#2563eb';
          g.globalAlpha = (st.tool === 'hl' ? 0.36 : 0.92) * alphaMult;
          g.lineWidth = st.tool === 'hl' ? 2.6 : 1.25;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          g.beginPath();
          st.points.forEach((pt, k) => {
            const px = docRect.x + pt.nx * docRect.w;
            const py = docRect.y + pt.ny * docRect.h;
            if (k === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
          });
          g.stroke();
          g.restore();
        };

        for (let cIdx = 0; cIdx < clips.length; cIdx++) {
          const c = clips[cIdx];
          if (!c || c.isOrigin || !Array.isArray(c.strokes)) continue;
          const { alpha } = this._getPenchatViewerClipVisualState(c.clipSeq);
          if (alpha <= 0.01) continue;
          c.strokes.forEach((s) => drawMiniNorm(s, alpha));
        }
        draftStrokes.forEach((s) => drawMiniNorm(s, 1.0));
      });
    }

    async _hydratePenchatBoardCollabState(pkg, shortId) {
      if (!pkg || !shortId || !/^s[a-z0-9]{10,32}$/.test(shortId)) return;
      const token = (this._pcCollabHydrateToken = (this._pcCollabHydrateToken || 0) + 1);
      try {
        const [meta, rtdbSig] = await Promise.all([
          this.fetchPenchatBoardMeta(shortId).catch(() => null),
          this.fetchPenchatBoardRtdbSignal(shortId).catch(() => null)
        ]);
        if (this._pcCollabHydrateToken !== token || this._viewerPkg !== pkg) return;

        if (meta) {
          pkg._penchatBoardMeta = meta;
          if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();
          this._penchatBoardLockCache.set(shortId, Boolean(meta.isLocked));
        }
        pkg._pcIsBoardOwner = await this._canCurrentClientManagePenchatBoard(shortId, meta, pkg).catch(() => false);
        this._markPenchatBoardRepliesSeen(shortId, Number(rtdbSig && rtdbSig.lastRepliedAt) || Date.now());
        const latestSeq = Math.max(Number(rtdbSig && rtdbSig.latestClipSeq) || 0, 0);
        pkg._pcLastKnownRtdbSeq = latestSeq || 1;
        pkg._pcLastKnownLockUpdatedAt = Number(rtdbSig && rtdbSig.lockUpdatedAt) || 0;

        let fetchedClips = [];
        if (latestSeq >= 2) {
          fetchedClips = await this.fetchPenchatBoardClips(shortId, latestSeq).catch(() => []);
        }
        if (this._pcCollabHydrateToken !== token || this._viewerPkg !== pkg) return;

        this._ensurePenchatViewerPkgClipModel(pkg);
        if (fetchedClips.length > 0) {
          const prevMap = new Map(
            (Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : []).map((c) => [c && c.clipSeq, c])
          );
          const origin0 = pkg._penchatBoardClips[0];
          const normalized = fetchedClips.map((c) => {
            const norm = this._normalizeLoadedBoardClip(c);
            const prev = prevMap.get(norm.clipSeq);
            if (prev) {
              norm.visible = prev.visible !== false;
              if (prev._cachedAudioDataUrl && !norm._cachedAudioDataUrl) {
                norm._cachedAudioDataUrl = prev._cachedAudioDataUrl;
              }
              if (prev.authorName && !norm.authorName) {
                norm.authorName = prev.authorName;
                norm.title = prev.title || prev.authorName;
              }
            }
            return norm;
          });
          pkg._penchatBoardClips = [origin0, ...normalized];
          pkg._pcLastKnownRtdbSeq = Math.max(
            pkg._pcLastKnownRtdbSeq || 1,
            normalized[normalized.length - 1].clipSeq || 1
          );
          if (rtdbSig && rtdbSig.lastReplyAuthor && normalized.length > 0) {
            const lastClip = normalized[normalized.length - 1];
            if (!lastClip.authorName) {
              lastClip.authorName = String(rtdbSig.lastReplyAuthor).trim();
              lastClip.title = `${lastClip.authorName} (#${lastClip.clipSeq})`;
            }
          }
          // 다음 참여자 색상 자동 순환 갱신 (아직 드래프트를 그리지 않은 경우)
          if (this._pcReplyState && this._pcReplyState.strokes.length === 0) {
            this._pcReplyState.color = PENCHAT_COLLAB_AUTO_COLORS[pkg._penchatBoardClips.length % PENCHAT_COLLAB_AUTO_COLORS.length];
          }
        }

        const curIdx = this._viewerSlideIdx || 0;
        this._syncPenchatViewerDietChrome(pkg, curIdx);
        if (pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
          this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
        }
      } catch (_) { }
    }

    _normalizeLoadedBoardClip(rawClip) {
      const seq = Math.max(2, Math.floor(Number(rawClip && rawClip.clipSeq) || 2));
      const color = (rawClip && rawClip.color) || PENCHAT_COLLAB_AUTO_COLORS[(seq - 1) % PENCHAT_COLLAB_AUTO_COLORS.length];
      const authorName = String((rawClip && rawClip.authorName) || '').trim();
      const memoText = String((rawClip && rawClip.memoText) || '').trim();
      const hasAudio = Boolean(rawClip && rawClip.hasAudio && Number(rawClip.durationMs) > 0);
      const baseTitle = authorName
        ? authorName
        : ((rawClip && rawClip.title) ? String(rawClip.title) : `참여자 ${seq}`);
      return {
        ...rawClip,
        clipSeq: seq,
        isOrigin: false,
        visible: rawClip && rawClip.visible === false ? false : true,
        color,
        authorName,
        memoText,
        title: baseTitle,
        hasAudio,
        durationMs: hasAudio ? (Number(rawClip.durationMs) || 0) : 0,
        strokes: Array.isArray(rawClip && rawClip.strokes) ? rawClip.strokes : [],
        laserStrokes: Array.isArray(rawClip && rawClip.laserStrokes) ? rawClip.laserStrokes : [],
        pageTimeline: Array.isArray(rawClip && rawClip.pageTimeline) ? rawClip.pageTimeline : []
      };
    }

    _startPenchatViewerLiveClipWatcher(shortId) {
      this._stopPenchatViewerLiveClipWatcher();
      if (!shortId || !/^s[a-z0-9]{10,32}$/.test(shortId)) return;
      if (typeof window === 'undefined' || (window.location && !/^https?:$/i.test(window.location.protocol))) return;

      this._pcLiveClipWatcherTimer = setInterval(async () => {
        if (typeof document !== 'undefined' && document.hidden) return;
        if (typeof this._isSmartNoteViewerOverlayOpen === 'function' && !this._isSmartNoteViewerOverlayOpen()) return;
        const pkg = this._viewerPkg;
        if (!pkg || this._resolvePenchatViewerBoardShortId(pkg) !== shortId) return;

        const sig = await this.fetchPenchatBoardRtdbSignal(shortId).catch(() => null);
        if (!sig || this._viewerPkg !== pkg) return;

        const lockTs = Number(sig.lockUpdatedAt) || 0;
        if (lockTs > (Number(pkg._pcLastKnownLockUpdatedAt) || 0)) {
          pkg._pcLastKnownLockUpdatedAt = lockTs;
          const freshMeta = await this.fetchPenchatBoardMeta(shortId).catch(() => null);
          if (freshMeta && this._viewerPkg === pkg) {
            const wasLocked = Boolean(pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked);
            pkg._penchatBoardMeta = freshMeta;
            if (freshMeta.isLocked) {
              this._stopPenchatReplyMicResources();
              if (this._pcReplyState) this._pcReplyState.tool = 'pan';
              this.closePenchatViewerUpdateModal();
            }
            if (freshMeta.isLocked !== wasLocked) {
              this._showPenchatViewerActionToast({
                text: freshMeta.isLocked ? '🔒 보드가 열람 전용으로 마감되었습니다' : '🔓 보드 잠금이 해제되어 다시 필기·업데이트할 수 있습니다'
              });
            }
            this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
          }
        }

        const remoteSeq = Number(sig.latestClipSeq) || 0;
        const knownSeq = Number(pkg._pcLastKnownRtdbSeq) || 1;
        if (remoteSeq > knownSeq) {
          const newTasks = [];
          for (let s = knownSeq + 1; s <= Math.min(30, remoteSeq); s++) {
            newTasks.push(
              this._firestoreRestReadDoc('shared_board_clips', `${shortId}_c_${s}`, true)
                .then((d) => (d && typeof d === 'object' ? this._normalizeLoadedBoardClip({ ...d, clipSeq: s }) : null))
                .catch(() => null)
            );
          }
          const arrived = (await Promise.all(newTasks)).filter(Boolean);
          if (arrived.length > 0 && this._viewerPkg === pkg) {
            this._ensurePenchatViewerPkgClipModel(pkg);
            const existingMap = new Map(pkg._penchatBoardClips.map((c) => [c.clipSeq, c]));
            let newestAdded = null;
            arrived.forEach((c) => {
              if (!existingMap.has(c.clipSeq)) {
                existingMap.set(c.clipSeq, c);
                newestAdded = c;
              }
            });
            pkg._penchatBoardClips = Array.from(existingMap.values()).sort((a, b) => (a.clipSeq || 0) - (b.clipSeq || 0));
            pkg._pcLastKnownRtdbSeq = Math.max(remoteSeq, pkg._penchatBoardClips[pkg._penchatBoardClips.length - 1].clipSeq || 1);

            const curIdx = this._viewerSlideIdx || 0;
            this._syncPenchatViewerDietChrome(pkg, curIdx);
            if (pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
              this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
            }
            if (newestAdded) {
              this._showPenchatViewerActionToast({
                text: newestAdded.hasAudio ? `🔔 #${newestAdded.clipSeq} 새 음성 설명이 추가되었습니다` : `🔔 #${newestAdded.clipSeq} 새 필기가 업데이트되었습니다`,
                playClipSeq: newestAdded.hasAudio ? newestAdded.clipSeq : 0
              });
            }
          }
        }
      }, 4500);
    }

    _stopPenchatViewerLiveClipWatcher() {
      if (this._pcLiveClipWatcherTimer) {
        clearInterval(this._pcLiveClipWatcherTimer);
        this._pcLiveClipWatcherTimer = null;
      }
    }

    async openSmartNoteViewer(pkg, forceNoteViewer = false) {
      if (!this._isPenchatMode) {
        return _origOpenSmartNoteViewer ? await _origOpenSmartNoteViewer.apply(this, arguments) : undefined;
      }
      this._clearPenchatReplayAutoReturnTimer();
      this._closePenchatViewerPopovers();
      this._stopPenchatReplyPreviewAudio();
      this._pcSelectedClipSeq = null;
      this._pcViewerManualThumbPref = null;

      const isPromoDraft = Boolean(pkg && pkg._isPromoBannerDraftPreview);
      if (pkg) {
        if (this._pendingPreviewShortId && /^s[a-z0-9]{10,32}$/.test(this._pendingPreviewShortId)) {
          pkg._penchatShareShortId = this._pendingPreviewShortId;
          pkg._openedFromFinishHub = true;
          this._pendingPreviewShortId = '';
        }
        if (this._pendingCloudVaultSharedOpen) {
          pkg._openedFromCloudVault = true;
          pkg._isLocalDirectWorkspacePreview = true;
          pkg._pcGateDismissedOnce = true;
          this._pendingCloudVaultSharedOpen = false;
        }
        const sid = this._resolvePenchatViewerBoardShortId(pkg);
        if (sid) pkg._penchatShareShortId = sid;
        if (forceNoteViewer && !isPromoDraft) pkg._pcGateDismissedOnce = true;
        this._restoreViewerPkgBaselineAfterClipReplay(pkg);
        this._ensurePenchatViewerPkgClipModel(pkg);
        this._initPenchatViewerCollabSession(pkg);
      }

      const needsPenchatGate = (!forceNoteViewer || isPromoDraft) && this._shouldShowPenchatEntryFullscreenGate(pkg);
      const res = _origOpenSmartNoteViewer
        ? await _origOpenSmartNoteViewer.call(this, pkg, !needsPenchatGate)
        : undefined;

      this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
      setTimeout(() => {
        if (this._viewerPkg === pkg) {
          this._refreshPenchatViewerThumbnails(pkg, this._viewerSlideIdx || 0);
        }
      }, 240);
      if (!needsPenchatGate) {
        setTimeout(() => this._maybeShowTapToHearIntroCue(true), 120);
      }

      const boardShortId = this._resolvePenchatViewerBoardShortId(pkg);
      if (boardShortId) {
        this._hydratePenchatBoardCollabState(pkg, boardShortId);
        this._startPenchatViewerLiveClipWatcher(boardShortId);
      } else {
        this._stopPenchatViewerLiveClipWatcher();
      }
      return res;
    }

    async switchSmartViewerSlide(idx, swipeDir = null, releaseVelocityX = 0, isRapidStep = false) {
      const prevIdx = this._viewerSlideIdx || 0;
      const res = _origSwitchSmartViewerSlide
        ? await _origSwitchSmartViewerSlide.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode) {
        if (
          this._pcReplyState &&
          this._pcReplyState.active &&
          this._pcReplyState.recStartedOnce &&
          this._viewerSlideIdx !== prevIdx
        ) {
          const tNow = this._getPenchatReplyRecElapsedMs();
          const curSl = this._viewerPkg && this._viewerPkg.playlistSlides && this._viewerPkg.playlistSlides[this._viewerSlideIdx];
          this._pcReplyState.pageTimeline.push({
            t: tNow,
            slideIdx: this._viewerSlideIdx || 0,
            slideUid: (curSl && curSl.slideUid) || ''
          });
        }
        this._applyOriginLayerVisibilityToStage(this._viewerPkg, this._viewerSlideIdx || 0);
        this._paintPenchatCollabCanvas();
        this._refreshPenchatViewerThumbnails(this._viewerPkg, this._viewerSlideIdx || 0);
      }
      return res;
    }

    _applySmartViewerTransform(opts = null) {
      const res = _origApplySmartViewerTransform
        ? _origApplySmartViewerTransform.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode) {
        this._syncPenchatViewerZoomLabels();
        if (!opts || !opts.horizDragOnly) {
          this._applyOriginLayerVisibilityToStage(this._viewerPkg, this._viewerSlideIdx || 0);
          this._syncPenchatCollabCanvasLayout();
        }
      }
      return res;
    }

    async exitSmartNoteViewerToEditMode() {
      this._stopPenchatViewerLiveClipWatcher();
      this._stopPenchatReplyMicResources();
      this._stopPenchatReplyPreviewAudio();
      this._closePenchatViewerPopovers();
      this._pcSelectedClipSeq = null;
      if (this._pcReplyState) this._pcReplyState.active = false;
      this._restoreViewerPkgBaselineAfterClipReplay(this._viewerPkg);
      if (this._viewerPkg && this._viewerPkg._openedFromCloudVault && this._localPreviewOriginalBackup) {
        this._viewerDidMutateLiveWorkspace = true;
        this._viewerSlideIdx = Math.max(0, Number(this._localPreviewOriginalBackup.index) || 0);
      }
      return _origExitSmartNoteViewerToEditMode
        ? await _origExitSmartNoteViewerToEditMode.apply(this, arguments)
        : undefined;
    }

    async openNoteViewerFromEndingOverlay(offset = 0) {
      this._clearPenchatReplayAutoReturnTimer();
      this._restoreViewerPkgBaselineAfterClipReplay(this._viewerPkg);
      return _origOpenNoteViewerFromEndingOverlay
        ? await _origOpenNoteViewerFromEndingOverlay.apply(this, arguments)
        : undefined;
    }

    _syncSmartViewerHeaderControls(idx, total, slide, didChangeSlide = false) {
      const res = _origSyncSmartViewerHeaderControls
        ? _origSyncSmartViewerHeaderControls.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode) {
        this._syncPenchatViewerDietChrome(this._viewerPkg, idx);
      }
      return res;
    }

    // 1단계 웰컴 게이트 UI 동기화: 디지털 명함 풀카드 + [▶ 전체화면으로 설명 듣기] / [⤢ 보드 먼저 보기]
    _syncViewerEntryGateUI(pkg = this._viewerPkg, startIdx = 0) {
      const res = _origSyncViewerEntryGateUI
        ? _origSyncViewerEntryGateUI.apply(this, arguments)
        : undefined;
      if (!this._isPenchatMode) return res;

      this._ensurePenchatViewerPkgClipModel(pkg);
      const audioInfo = this._getPenchatViewerLatestAudioInfo(pkg, startIdx);
      const validBanner = (typeof this._getValidViewerPromoBanner === 'function')
        ? this._getValidViewerPromoBanner(pkg)
        : null;
      const canFs = this._canRequestNativeBrowserFullscreen() && !document.fullscreenElement && !document.webkitFullscreenElement;

      const gatePromo = document.getElementById('viewerGatePromoBannerWrap');
      const btnGateVideo = document.getElementById('btnViewerGateWatchVideo');
      const lblGateVideo = document.getElementById('lblViewerGateWatchVideo');
      const btnGateNote = document.getElementById('btnViewerFullscreenGateStart');
      const lblGateNote = document.getElementById('lblViewerGateNote');
      const actionGroup = document.getElementById('viewerGateActionGroup');

      if (gatePromo) {
        gatePromo.innerHTML = '';
        if (validBanner && typeof this._renderPromoBannerPillDOM === 'function') {
          gatePromo.appendChild(this._renderPromoBannerPillDOM(validBanner, 'gate'));
          gatePromo.style.display = 'flex';
        } else {
          gatePromo.style.display = 'none';
        }
      }

      if (audioInfo && audioInfo.hasAudio) {
        const durTxt = this._formatPenchatCompactDuration(audioInfo.durationMs, false);
        const durSuffix = durTxt ? ` (${durTxt})` : '';
        if (btnGateVideo) {
          btnGateVideo.style.display = 'inline-flex';
          btnGateVideo.dataset.targetClipSeq = String(audioInfo.clipSeq || 1);
        }
        if (lblGateVideo) {
          lblGateVideo.textContent = canFs
            ? `전체화면으로 설명 듣기${durSuffix}`
            : `설명 바로 듣기${durSuffix}`;
        }
        if (actionGroup) actionGroup.classList.add('has-dual-choice');
        if (lblGateNote) lblGateNote.textContent = '⤢ 보드 먼저 보기';
      } else {
        if (btnGateVideo) btnGateVideo.style.display = 'none';
        if (actionGroup) actionGroup.classList.remove('has-dual-choice');
        if (lblGateNote) {
          lblGateNote.textContent = canFs ? '⤢ 전체화면으로 보드 열기' : '보드 열기';
        }
      }

      // 게이트 버튼 클릭을 Penchat 멀티클립 재생 및 전체화면 진입과 직결
      if (btnGateNote && !btnGateNote._pcCollabGateBound) {
        btnGateNote._pcCollabGateBound = true;
        btnGateNote.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this._enterPenchatCollabBoardFromGate(false);
        };
      }
      if (btnGateVideo && !btnGateVideo._pcCollabGateBound) {
        btnGateVideo._pcCollabGateBound = true;
        btnGateVideo.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this._enterPenchatCollabBoardFromGate(true);
        };
      }
      return res;
    }

    _enterPenchatCollabBoardFromGate(autoPlayLatestAudio = false) {
      if (typeof this._unlockAudioPlayerForMobileGesture === 'function') {
        this._unlockAudioPlayerForMobileGesture(true);
      }
      if (this._canRequestNativeBrowserFullscreen() && !document.fullscreenElement && !document.webkitFullscreenElement) {
        const docEl = document.documentElement;
        const req = docEl && (docEl.requestFullscreen || docEl.webkitRequestFullscreen);
        if (typeof req === 'function') {
          try {
            const p = req.call(docEl);
            if (p && typeof p.catch === 'function') p.catch(() => { });
          } catch (_) { }
        }
      }
      if (this._viewerPkg) this._viewerPkg._pcGateDismissedOnce = true;
      const overlay = document.getElementById('smartNoteViewerOverlay');
      const fsGate = document.getElementById('viewerFullscreenGate');
      if (overlay) overlay.classList.remove('viewer-entry-gate-active', 'viewer-immersive-fullscreen');
      if (fsGate) fsGate.style.display = 'none';

      // 첫 진입 시 무조건 '↖ 이동' 도구로 시작
      this.setPenchatViewerReplyTool('pan');
      if (typeof this.fitSmartViewerStageToScreen === 'function') {
        this.fitSmartViewerStageToScreen(true);
        setTimeout(() => {
          if (overlay && overlay.style.display !== 'none' && (this._viewerZoom || 1.0) <= 1.02) {
            this.fitSmartViewerStageToScreen(true);
          }
        }, 160);
      }

      if (autoPlayLatestAudio) {
        const info = this._getPenchatViewerLatestAudioInfo(this._viewerPkg, this._viewerSlideIdx || 0);
        if (info && info.hasAudio) {
          this.playPenchatViewerBoardClip(info.clipSeq || 1, null, null);
          return;
        }
      }
      setTimeout(() => this._maybeShowTapToHearIntroCue(true), 140);
    }

    syncSmartViewerPromoBannerUI(pkg = this._viewerPkg) {
      const res = _origSyncSmartViewerPromoBannerUI
        ? _origSyncSmartViewerPromoBannerUI.apply(this, arguments)
        : undefined;
      if (!this._isPenchatMode) return res;
      this._syncPenchatViewerTopLeftBizUI(pkg);
      return res;
    }

    _clearPenchatReplayAutoReturnTimer() {
      if (this._pcAutoReturnAfterReplayTimer) {
        clearTimeout(this._pcAutoReturnAfterReplayTimer);
        this._pcAutoReturnAfterReplayTimer = null;
      }
    }

    showAudioLectureEndingOverlay() {
      if (this._isPenchatMode && this.isStudentAudioVideoOnlyMode) {
        this._clearPenchatReplayAutoReturnTimer();
        const { curIdx, hasNextVideo } = this._getStudentEndingSlideContext();
        if (typeof this._setViewerSavedPlayMs === 'function') {
          this._setViewerSavedPlayMs(curIdx, 0);
        }
        this._pcAutoReturnAfterReplayTimer = setTimeout(() => {
          this._pcAutoReturnAfterReplayTimer = null;
          if (!this.isStudentAudioVideoOnlyMode || this.isAudioPlaying) return;
          if (hasNextVideo && typeof this.advanceToNextVideoFromEndingOverlay === 'function') {
            this.advanceToNextVideoFromEndingOverlay(true);
          } else if (typeof this.openNoteViewerFromEndingOverlay === 'function') {
            this.openNoteViewerFromEndingOverlay(0);
          }
        }, 650);
        return;
      }
      return _origShowAudioLectureEndingOverlay
        ? _origShowAudioLectureEndingOverlay.apply(this, arguments)
        : undefined;
    }

    hideAudioLectureEndingOverlay() {
      this._clearPenchatReplayAutoReturnTimer();
      return _origHideAudioLectureEndingOverlay
        ? _origHideAudioLectureEndingOverlay.apply(this, arguments)
        : undefined;
    }

    async returnToSmartViewerFromStudentVideo(options = null) {
      this._clearPenchatReplayAutoReturnTimer();
      this._restoreViewerPkgBaselineAfterClipReplay(this._viewerPkg);
      return _origReturnToSmartViewerFromStudentVideo
        ? await _origReturnToSmartViewerFromStudentVideo.apply(this, arguments)
        : undefined;
    }

    // =========================================================================
    // 3-C. 본 프로그램 100% 패밀리룩 공유 협업보드 필기(펜·도형·형광·레이저·지우개) · [기록 N ▾] · 업데이트 모달
    // =========================================================================
    _syncPenchatCollabCanvasLayout() {
      const cv = document.getElementById('pcViewerCollabCanvas');
      const imgEl = document.getElementById('smartNoteViewerImg');
      const stage = document.getElementById('smartNoteViewerStage');
      if (!cv || !stage) return;
      if (this._isViewerPinching && this._viewerPinchBaseW > 2 && this._viewerPinchBaseH > 2) {
        cv.style.width = `${this._viewerPinchBaseW}px`;
        cv.style.height = `${this._viewerPinchBaseH}px`;
        return;
      }
      const zoom = this._viewerZoom || 1.0;
      const baseW = this._viewerBaseW || (imgEl && parseFloat(imgEl.style.width)) || 600;
      const baseH = this._viewerBaseH || (imgEl && parseFloat(imgEl.style.height)) || 780;
      const cssW = Math.max(2, Math.round((baseW * zoom) / 2) * 2);
      const cssH = Math.max(2, Math.round((baseH * zoom) / 2) * 2);
      if (cv._lastCssW !== cssW || cv._lastCssH !== cssH) {
        cv._lastCssW = cssW;
        cv._lastCssH = cssH;
        cv.style.width = `${cssW}px`;
        cv.style.height = `${cssH}px`;
      }
      this._paintPenchatCollabCanvas();
    }

    _buildNormalizedShapePoints(shapeKind, p0, p1, tVal = null) {
      const clamp = (v) => Number(Math.max(0.001, Math.min(0.999, v)).toFixed(4));
      const mk = (x, y) => {
        const o = { nx: clamp(x), ny: clamp(y), p: 0.5 };
        if (typeof tVal === 'number') o.t = tVal;
        return o;
      };
      const x0 = p0.nx, y0 = p0.ny, x1 = p1.nx, y1 = p1.ny;
      if (shapeKind === 'line') {
        return [mk(x0, y0), mk(x1, y1)];
      }
      if (shapeKind === 'rect') {
        const lx = Math.min(x0, x1), rx = Math.max(x0, x1);
        const ty = Math.min(y0, y1), by = Math.max(y0, y1);
        return [mk(lx, ty), mk(rx, ty), mk(rx, by), mk(lx, by), mk(lx, ty)];
      }
      if (shapeKind === 'triangle') {
        const lx = Math.min(x0, x1), rx = Math.max(x0, x1);
        const ty = Math.min(y0, y1), by = Math.max(y0, y1);
        const mx = (lx + rx) * 0.5;
        return [mk(mx, ty), mk(rx, by), mk(lx, by), mk(mx, ty)];
      }
      if (shapeKind === 'circle') {
        const cx = (x0 + x1) * 0.5, cy = (y0 + y1) * 0.5;
        const rx = Math.max(0.004, Math.abs(x1 - x0) * 0.5);
        const ry = Math.max(0.004, Math.abs(y1 - y0) * 0.5);
        const pts = [];
        const N = 36;
        for (let i = 0; i <= N; i++) {
          const ang = (i / N) * Math.PI * 2;
          pts.push(mk(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry));
        }
        return pts;
      }
      if (shapeKind === 'arc') {
        const cx = (x0 + x1) * 0.5, cy = y1;
        const rx = Math.max(0.004, Math.abs(x1 - x0) * 0.5);
        const ry = y0 <= y1 ? -Math.max(0.006, Math.abs(y1 - y0)) : Math.max(0.006, Math.abs(y1 - y0));
        const pts = [];
        const N = 24;
        for (let i = 0; i <= N; i++) {
          const ang = Math.PI - (i / N) * Math.PI;
          pts.push(mk(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry));
        }
        return pts;
      }
      return [mk(x0, y0), mk(x1, y1)];
    }

    _drawNormStrokeOnCollabCtx(ctx, st, cssW, cssH, alpha = 1, isHighlighted = false) {
      if (!st || alpha <= 0.01 || !Array.isArray(st.points) || st.points.length < 2) return;
      ctx.save();
      const isHl = st.tool === 'hl';
      const baseRefW = Math.max(320, cssW);
      const wRatio = Number(st.widthNorm) > 0 ? Number(st.widthNorm) : (isHl ? 0.026 : 0.0052);
      const lw = Math.max(isHl ? 9 : 1.8, baseRefW * wRatio);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const traceStrokePath = () => {
        const pts = st.points;
        ctx.beginPath();
        ctx.moveTo(pts[0].nx * cssW, pts[0].ny * cssH);
        if (st.isGeometricShape || pts.length === 2) {
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].nx * cssW, pts[i].ny * cssH);
          }
        } else {
          for (let i = 1; i < pts.length - 1; i++) {
            const midX = ((pts[i].nx + pts[i + 1].nx) * 0.5) * cssW;
            const midY = ((pts[i].ny + pts[i + 1].ny) * 0.5) * cssH;
            ctx.quadraticCurveTo(pts[i].nx * cssW, pts[i].ny * cssH, midX, midY);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last.nx * cssW, last.ny * cssH);
        }
      };

      // 시점 타임머신에서 선택된 시점의 새 필기는 은은한 외곽 후광으로 한눈에 띄게 강조!
      if (isHighlighted && !isHl) {
        ctx.save();
        ctx.globalAlpha = 0.22 * alpha;
        ctx.strokeStyle = st.color || '#2563eb';
        ctx.lineWidth = lw + 7;
        traceStrokePath();
        ctx.stroke();
        ctx.restore();
      }

      if (isHl) {
        ctx.globalAlpha = 0.36 * alpha;
        ctx.globalCompositeOperation = 'multiply';
      } else {
        ctx.globalAlpha = 0.96 * alpha;
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.strokeStyle = st.color || '#2563eb';
      ctx.lineWidth = lw;
      if (st.dashed && !isHl) {
        ctx.setLineDash([lw * 2.1, lw * 2.0]);
      }

      traceStrokePath();
      ctx.stroke();
      ctx.restore();
    }

    _drawLiveLaserOnCollabCtx(ctx, ls, cssW, cssH, nowPerf) {
      if (!ls || !Array.isArray(ls.points) || ls.points.length < 2) return false;
      const fadeStart = ls._releasedPerf || Infinity;
      let life = 1.0;
      if (nowPerf > fadeStart) {
        life = 1 - Math.min(1, (nowPerf - fadeStart) / 900);
      }
      if (life <= 0.02) return false;

      const pts = ls.points;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.28 * life;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = Math.max(7, cssW * 0.014);
      ctx.beginPath();
      ctx.moveTo(pts[0].nx * cssW, pts[0].ny * cssH);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].nx * cssW, pts[i].ny * cssH);
      ctx.stroke();

      ctx.globalAlpha = 0.92 * life;
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = Math.max(2.6, cssW * 0.0052);
      ctx.stroke();

      const tip = pts[pts.length - 1];
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tip.nx * cssW, tip.ny * cssH, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return true;
    }

    _paintPenchatCollabCanvas() {
      const cv = document.getElementById('pcViewerCollabCanvas');
      if (!cv) return;
      const pkg = this._viewerPkg;
      const curIdx = this._viewerSlideIdx || 0;
      const st = this._pcReplyState;
      const isLocked = Boolean(pkg && pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked);
      const isDrawingMode = Boolean(!isLocked && st && st.active && st.uiMode === 'reply' && st.tool && st.tool !== 'pan');
      const clips = (pkg && Array.isArray(pkg._penchatBoardClips)) ? pkg._penchatBoardClips : [];

      const visibleClipStrokes = [];
      for (let i = 0; i < clips.length; i++) {
        const c = clips[i];
        if (!c || c.isOrigin || !(Number(c.clipSeq) >= 2)) continue;
        const { alpha, highlight } = this._getPenchatViewerClipVisualState(c.clipSeq);
        if (alpha <= 0.01 || !Array.isArray(c.strokes)) continue;
        for (let k = 0; k < c.strokes.length; k++) {
          const s = c.strokes[k];
          if (s && Number(s.slideIdx) === curIdx) {
            visibleClipStrokes.push({ stroke: s, alpha, highlight });
          }
        }
      }

      const draftStrokes = (st && Array.isArray(st.strokes))
        ? st.strokes.filter((s) => s && Number(s.slideIdx) === curIdx)
        : [];
      const curDraftStroke = (st && st.curStroke && Number(st.curStroke.slideIdx) === curIdx)
        ? st.curStroke
        : null;
      const liveLasers = (st && Array.isArray(st.liveLasers))
        ? st.liveLasers.filter((s) => s && Number(s.slideIdx) === curIdx)
        : [];

      const hasAnythingToDraw = visibleClipStrokes.length > 0 || draftStrokes.length > 0 || Boolean(curDraftStroke) || liveLasers.length > 0;
      if (!hasAnythingToDraw && !isDrawingMode) {
        if (cv.width > 0 || cv.height > 0) {
          const g0 = cv.getContext('2d');
          if (g0) g0.clearRect(0, 0, cv.width, cv.height);
          try { cv.width = 0; cv.height = 0; } catch (_) { }
        }
        cv.style.display = 'none';
        return;
      }

      const cssW = Math.max(2, cv._lastCssW || parseFloat(cv.style.width) || this._viewerBaseW || 600);
      const cssH = Math.max(2, cv._lastCssH || parseFloat(cv.style.height) || this._viewerBaseH || 780);
      const rawDpr = (typeof window !== 'undefined' && Number(window.devicePixelRatio) > 0)
        ? Math.min(2.5, Number(window.devicePixelRatio))
        : 1.5;
      const maxSide = 2688;
      const maxArea = 5200000;
      const capScale = Math.min(
        1.0,
        maxSide / Math.max(1, cssW * rawDpr, cssH * rawDpr),
        Math.sqrt(maxArea / Math.max(1, cssW * rawDpr * cssH * rawDpr))
      );
      const effDpr = rawDpr * capScale;
      const pxW = Math.max(2, Math.round(cssW * effDpr));
      const pxH = Math.max(2, Math.round(cssH * effDpr));

      if (cv.width !== pxW || cv.height !== pxH) {
        cv.width = pxW;
        cv.height = pxH;
      }
      cv.style.display = 'block';
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(pxW / cssW, 0, 0, pxH / cssH, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      for (let i = 0; i < visibleClipStrokes.length; i++) {
        const item = visibleClipStrokes[i];
        this._drawNormStrokeOnCollabCtx(ctx, item.stroke, cssW, cssH, item.alpha, item.highlight);
      }
      for (let i = 0; i < draftStrokes.length; i++) {
        this._drawNormStrokeOnCollabCtx(ctx, draftStrokes[i], cssW, cssH, 1.0, false);
      }
      if (curDraftStroke) {
        this._drawNormStrokeOnCollabCtx(ctx, curDraftStroke, cssW, cssH, 1.0, false);
      }

      if (liveLasers.length > 0 && st) {
        const nowPerf = performance.now();
        let anyAlive = false;
        st.liveLasers = st.liveLasers.filter((ls) => {
          if (!ls) return false;
          if (Number(ls.slideIdx) !== curIdx) {
            return !ls._releasedPerf || (nowPerf - ls._releasedPerf) < 900;
          }
          const alive = this._drawLiveLaserOnCollabCtx(ctx, ls, cssW, cssH, nowPerf);
          if (alive) anyAlive = true;
          return alive;
        });
        if (anyAlive && !this._pcLaserFadeRafId) {
          this._pcLaserFadeRafId = requestAnimationFrame(() => {
            this._pcLaserFadeRafId = null;
            this._paintPenchatCollabCanvas();
          });
        }
      }
    }

    _getPenchatReplyRecElapsedMs() {
      const st = this._pcReplyState;
      if (!st) return 0;
      if (st.recActive && st.recSegStartPerf > 0) {
        return Math.max(0, Math.round(st.recAccumMs + (performance.now() - st.recSegStartPerf)));
      }
      return Math.max(0, Math.round(st.recAccumMs || 0));
    }

    enterPenchatViewerReplyMode() {
      this._closePenchatViewerPopovers();
      const pkg = this._viewerPkg;
      if (!pkg) return;
      if (pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked) {
        this._showPenchatViewerActionToast({ text: '🔒 마감된 보드입니다' });
        return;
      }
      if (!this._pcReplyState || !this._pcReplyState.active) {
        this._initPenchatViewerCollabSession(pkg);
      }
      const st = this._pcReplyState;
      this._pcSelectedClipSeq = null;
      st.uiMode = 'reply';
      const clips = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : [{}];
      if (st.strokes.length === 0) {
        st.color = PENCHAT_COLLAB_AUTO_COLORS[clips.length % PENCHAT_COLLAB_AUTO_COLORS.length];
      }
      if (typeof window !== 'undefined' && window.innerWidth <= 600) {
        st.inkUiMode = 'bar';
      }
      st.tool = 'pen';
      const curIdx = this._viewerSlideIdx || 0;
      this._syncPenchatViewerDietChrome(pkg, curIdx);
      if (pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
        this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
      }
    }

    cancelPenchatViewerReplyMode() {
      this._closePenchatViewerPopovers();
      this._stopPenchatReplyMicResources();
      this._stopPenchatReplyPreviewAudio();
      const st = this._pcReplyState;
      const pkg = this._viewerPkg;
      if (st) {
        st.uiMode = 'view';
        st.tool = 'pan';
        st.strokes = [];
        st.redoStack = [];
        st.laserStrokes = [];
        st.liveLasers = [];
        st.curStroke = null;
        st.curShapePreview = null;
        st.curLaser = null;
        st.drawing = false;
        st.recStartedOnce = false;
        st.recAccumMs = 0;
        st.finalizedAudio = null;
        st.mockAudioDataUrl = '';
      }
      const curIdx = this._viewerSlideIdx || 0;
      this._syncPenchatViewerDietChrome(pkg, curIdx);
      if (pkg && pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
        this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
      }
    }

    async startOrResumePenchatViewerRecording() {
      this._closePenchatViewerPopovers();
      this._stopPenchatReplyPreviewAudio();
      const pkg = this._viewerPkg;
      if (!pkg) return;
      if (pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked) {
        this._showPenchatViewerActionToast({ text: '🔒 마감된 보드에는 녹화를 추가할 수 없습니다' });
        return;
      }
      if (!this._pcReplyState || !this._pcReplyState.active) {
        this._initPenchatViewerCollabSession(pkg);
      }
      if (this._pcReplyState.uiMode !== 'reply') {
        this._pcReplyState.uiMode = 'reply';
      }
      if (this._pcReplyState.tool === 'pan') {
        this.setPenchatViewerReplyTool('pen');
      }
      await this.togglePenchatViewerReplyMic();
    }

    async togglePenchatViewerReplyMic() {
      const st = this._pcReplyState;
      if (!st || !st.active || st.submitting) return;

      if (st.recActive) {
        st.recAccumMs = this._getPenchatReplyRecElapsedMs();
        st.recActive = false;
        st.recSegStartPerf = 0;
        if (st.recTimerId) {
          clearInterval(st.recTimerId);
          st.recTimerId = null;
        }
        if (st.mediaRecorder && st.mediaRecorder.state === 'recording' && typeof st.mediaRecorder.pause === 'function') {
          try { st.mediaRecorder.pause(); } catch (_) { }
        }
        this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
        return;
      }

      if (!st.mediaRecorder) {
        if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function' || typeof MediaRecorder === 'undefined') {
          this._showPenchatViewerActionToast({ text: '이 브라우저에서는 마이크 녹음을 사용할 수 없습니다' });
          return;
        }
        let stream = null;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 }
          });
        } catch (_) {
          this._showPenchatViewerActionToast({ text: '마이크 권한을 허용해 주시면 음성 설명을 함께 녹화할 수 있습니다' });
          return;
        }
        if (!this._pcReplyState || !this._pcReplyState.active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
        let chosenMime = '';
        for (let i = 0; i < candidates.length; i++) {
          if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(candidates[i])) {
            chosenMime = candidates[i];
            break;
          }
        }
        const recOpts = chosenMime
          ? { mimeType: chosenMime, audioBitsPerSecond: 36000 }
          : { audioBitsPerSecond: 36000 };
        const mr = new MediaRecorder(stream, recOpts);
        st.mediaStream = stream;
        st.mediaRecorder = mr;
        st.audioMimeType = mr.mimeType || chosenMime || 'audio/webm';
        st.audioChunks = [];
        st.finalizedAudio = null;
        mr.ondataavailable = (ev) => {
          if (ev && ev.data && ev.data.size > 0) st.audioChunks.push(ev.data);
        };

        st.strokes.forEach((s) => {
          if (s) {
            s.preExistingInClip = true;
            s.tStart = null;
            s.tEnd = null;
          }
        });
        const curIdx = this._viewerSlideIdx || 0;
        const curSl = this._viewerPkg && this._viewerPkg.playlistSlides && this._viewerPkg.playlistSlides[curIdx];
        st.pageTimeline = [{ t: 0, slideIdx: curIdx, slideUid: (curSl && curSl.slideUid) || '' }];
        st.recStartedOnce = true;
        mr.start(250);
      } else if (st.mediaRecorder.state === 'paused' && typeof st.mediaRecorder.resume === 'function') {
        try { st.mediaRecorder.resume(); } catch (_) { }
      }

      st.recActive = true;
      st.recSegStartPerf = performance.now();
      if (st.recTimerId) clearInterval(st.recTimerId);
      st.recTimerId = setInterval(() => this._syncPenchatReplyMicBtnText(), 200);
      this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
    }

    async finishPenchatViewerReplyRecordingToReady() {
      const st = this._pcReplyState;
      if (!st || !st.active) return;
      st.finalizedAudio = await this._finalizePenchatReplyAudioDataUrl();
      this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
    }

    _stopPenchatReplyPreviewAudio() {
      const st = this._pcReplyState;
      if (!st) return;
      if (st.previewAudioEl) {
        try {
          st.previewAudioEl.pause();
          st.previewAudioEl.src = '';
        } catch (_) { }
        st.previewAudioEl = null;
      }
      st.isPreviewPlaying = false;
    }

    previewPenchatViewerReplyAudio() {
      const st = this._pcReplyState;
      if (!st || !st.finalizedAudio || !st.finalizedAudio.hasAudio || !st.finalizedAudio.audioDataUrl) return;
      if (st.isPreviewPlaying) {
        this._stopPenchatReplyPreviewAudio();
        this._syncPenchatReplyToolbarUI();
        return;
      }
      this._stopPenchatReplyPreviewAudio();
      try {
        const aud = new Audio(st.finalizedAudio.audioDataUrl);
        st.previewAudioEl = aud;
        st.isPreviewPlaying = true;
        this._syncPenchatReplyToolbarUI();
        aud.onended = () => {
          st.isPreviewPlaying = false;
          st.previewAudioEl = null;
          this._syncPenchatReplyToolbarUI();
        };
        aud.onerror = () => {
          st.isPreviewPlaying = false;
          st.previewAudioEl = null;
          this._syncPenchatReplyToolbarUI();
        };
        const p = aud.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            st.isPreviewPlaying = false;
            st.previewAudioEl = null;
            this._syncPenchatReplyToolbarUI();
          });
        }
      } catch (_) {
        st.isPreviewPlaying = false;
        this._syncPenchatReplyToolbarUI();
      }
    }

    clearPenchatViewerReplyRecordedAudio() {
      const st = this._pcReplyState;
      if (!st) return;
      this._stopPenchatReplyPreviewAudio();
      this._stopPenchatReplyMicResources();
      st.finalizedAudio = null;
      st.recAccumMs = 0;
      st.recStartedOnce = false;
      st.mockAudioDataUrl = '';
      this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
    }

    async _finalizePenchatReplyAudioDataUrl() {
      const st = this._pcReplyState;
      if (!st) return { hasAudio: false, audioDataUrl: '', mimeType: '', durationMs: 0 };
      if (st.finalizedAudio && st.finalizedAudio.hasAudio) {
        return st.finalizedAudio;
      }
      const elapsed = this._getPenchatReplyRecElapsedMs();
      if (st.recTimerId) {
        clearInterval(st.recTimerId);
        st.recTimerId = null;
      }
      st.recActive = false;
      st.recAccumMs = elapsed;

      if (st.mockAudioDataUrl && elapsed >= 350) {
        this._stopPenchatReplyMicResources();
        return {
          hasAudio: true,
          audioDataUrl: st.mockAudioDataUrl,
          mimeType: st.audioMimeType || 'audio/wav',
          durationMs: elapsed
        };
      }

      if (!st.mediaRecorder || elapsed < 400) {
        this._stopPenchatReplyMicResources();
        return { hasAudio: false, audioDataUrl: '', mimeType: '', durationMs: 0 };
      }

      const mr = st.mediaRecorder;
      const blob = await new Promise((resolve) => {
        const finish = () => {
          const outBlob = new Blob(st.audioChunks || [], { type: st.audioMimeType || 'audio/webm' });
          resolve(outBlob);
        };
        if (mr.state === 'inactive') {
          finish();
          return;
        }
        mr.onstop = finish;
        try {
          mr.stop();
        } catch (_) {
          finish();
        }
      });

      const mimeType = st.audioMimeType || blob.type || 'audio/webm';
      this._stopPenchatReplyMicResources();
      if (!blob || blob.size < 64) {
        return { hasAudio: false, audioDataUrl: '', mimeType: '', durationMs: 0 };
      }
      const dataUrl = await new Promise((resolve) => {
        const fr = new FileReader();
        fr.onloadend = () => resolve(typeof fr.result === 'string' ? fr.result : '');
        fr.onerror = () => resolve('');
        fr.readAsDataURL(blob);
      });
      return {
        hasAudio: Boolean(dataUrl),
        audioDataUrl: dataUrl,
        mimeType,
        durationMs: Math.max(800, elapsed)
      };
    }

    _stopPenchatReplyMicResources() {
      const st = this._pcReplyState;
      if (!st) return;
      if (st.recTimerId) {
        clearInterval(st.recTimerId);
        st.recTimerId = null;
      }
      st.recActive = false;
      if (st.mediaRecorder && st.mediaRecorder.state !== 'inactive') {
        try { st.mediaRecorder.onstop = null; st.mediaRecorder.stop(); } catch (_) { }
      }
      if (st.mediaStream) {
        try { st.mediaStream.getTracks().forEach((t) => t.stop()); } catch (_) { }
      }
      st.mediaRecorder = null;
      st.mediaStream = null;
    }

    setPenchatViewerReplyTool(tool) {
      if (!this._pcReplyState) return;
      const isLocked = Boolean(this._viewerPkg && this._viewerPkg._penchatBoardMeta && this._viewerPkg._penchatBoardMeta.isLocked);
      this._pcReplyState.tool = isLocked ? 'pan' : tool;
      const curIdx = this._viewerSlideIdx || 0;
      this._syncPenchatViewerDietChrome(this._viewerPkg, curIdx);
      if (this._viewerPkg && this._viewerPkg.playlistSlides && this._viewerPkg.playlistSlides[curIdx]) {
        this._renderSmartViewerHotspots(this._viewerPkg.playlistSlides[curIdx], curIdx);
      }
    }

    setPenchatViewerReplyColor(color) {
      if (!this._pcReplyState) return;
      this._pcReplyState.color = color;
      if (this._pcReplyState.tool === 'pan' || this._pcReplyState.tool === 'eraser' || this._pcReplyState.tool === 'laser') {
        this.setPenchatViewerReplyTool('pen');
      } else {
        this._syncPenchatReplyToolbarUI();
      }
    }

    setPenchatViewerInkUiMode(mode) {
      if (!this._pcReplyState) return;
      this._pcReplyState.inkUiMode = mode === 'pill' ? 'pill' : 'bar';
      try {
        localStorage.setItem('pc_viewer_ink_ui_mode_v1', this._pcReplyState.inkUiMode);
      } catch (_) { }
      this._closePenchatViewerPopovers();
      this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
    }

    undoPenchatViewerReplyStroke() {
      const st = this._pcReplyState;
      if (!st || !st.active) return;
      const curIdx = this._viewerSlideIdx || 0;
      for (let i = st.strokes.length - 1; i >= 0; i--) {
        if (Number(st.strokes[i].slideIdx) === curIdx) {
          const [removed] = st.strokes.splice(i, 1);
          if (!Array.isArray(st.redoStack)) st.redoStack = [];
          st.redoStack.push(removed);
          this._syncPenchatReplyToolbarUI();
          this._paintPenchatCollabCanvas();
          this._refreshPenchatViewerThumbnails(this._viewerPkg, curIdx);
          return;
        }
      }
    }

    redoPenchatViewerReplyStroke() {
      const st = this._pcReplyState;
      if (!st || !st.active || !Array.isArray(st.redoStack) || !st.redoStack.length) return;
      const curIdx = this._viewerSlideIdx || 0;
      for (let i = st.redoStack.length - 1; i >= 0; i--) {
        if (Number(st.redoStack[i].slideIdx) === curIdx) {
          const [restored] = st.redoStack.splice(i, 1);
          st.strokes.push(restored);
          this._syncPenchatReplyToolbarUI();
          this._paintPenchatCollabCanvas();
          this._refreshPenchatViewerThumbnails(this._viewerPkg, curIdx);
          return;
        }
      }
    }

    clearPenchatViewerDraftOnCurrentSlide() {
      const st = this._pcReplyState;
      if (!st || !st.active) return;
      const curIdx = this._viewerSlideIdx || 0;
      const before = st.strokes.length;
      st.strokes = st.strokes.filter((s) => Number(s.slideIdx) !== curIdx);
      if (st.strokes.length !== before) {
        st.redoStack = [];
        this._syncPenchatReplyToolbarUI();
        this._paintPenchatCollabCanvas();
        this._refreshPenchatViewerThumbnails(this._viewerPkg, curIdx);
        this._showPenchatViewerActionToast({ text: '내가 새로 그린 필기만 비웠습니다 (기존 기록 보호됨)' });
      }
    }

    _syncPenchatReplyMicBtnText() {
      const st = this._pcReplyState;
      if (!st) return;
      const lblTimer = document.getElementById('lblPcVRecTimer');
      const icoPause = document.getElementById('icoPcVRecPause');
      const elapsed = this._getPenchatReplyRecElapsedMs();
      if (lblTimer) {
        const totalSec = Math.max(0, Math.floor(elapsed / 1000));
        const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const ss = String(totalSec % 60).padStart(2, '0');
        lblTimer.textContent = `${mm}:${ss}`;
        lblTimer.style.color = st.recActive ? '#dc2626' : '#d97706';
      }
      if (icoPause) {
        icoPause.innerHTML = st.recActive
          ? '<rect x="5" y="4" width="4.5" height="16" rx="1.2"/><rect x="14.5" y="4" width="4.5" height="16" rx="1.2"/>'
          : '<polygon points="6 4 20 12 6 20 6 4"/>';
      }
    }

    togglePenchatViewerPillModule(modKey) {
      const st = this._pcReplyState;
      if (!st || !st.pillMods || !(modKey in st.pillMods)) return;
      st.pillMods[modKey] = !st.pillMods[modKey];
      this._syncPenchatReplyToolbarUI();
    }

    _syncPenchatReplyToolbarUI() {
      const st = this._pcReplyState;
      if (!st) return;
      this._syncPenchatReplyMicBtnText();

      const SHAPE_SLOT_SVGS = {
        line: '<svg width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="20" x2="20" y2="4" /></svg>',
        arc: '<svg width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round"><path d="M3.5 17.5 A 9 9 0 0 1 20.5 17.5" /><circle cx="12" cy="8.5" r="2" fill="currentColor" stroke="none" /></svg>',
        rect: '<svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1.8" /></svg>',
        circle: '<svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8" /></svg>',
        triangle: '<svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 4 21 19.5 3 19.5" /></svg>'
      };

      document.querySelectorAll('[data-pc-v-tool]').forEach((el) => {
        el.classList.toggle('active', el.getAttribute('data-pc-v-tool') === st.tool);
      });
      document.querySelectorAll('[data-pc-v-color]').forEach((dot) => {
        dot.classList.toggle('active', dot.getAttribute('data-pc-v-color') === st.color);
      });
      const mobColorDot = document.getElementById('pcVMobileCurColorDot');
      if (mobColorDot) mobColorDot.style.background = st.color;

      document.querySelectorAll('.pc-v-pen-svg-solid').forEach((el) => {
        el.style.display = st.dashed ? 'none' : '';
      });
      document.querySelectorAll('.pc-v-pen-svg-dashed').forEach((el) => {
        el.style.display = st.dashed ? '' : 'none';
      });

      const shapeSlot = document.getElementById('pcVShapeIconSlot');
      if (shapeSlot && st.hasPickedShape && SHAPE_SLOT_SVGS[st.shapeKind]) {
        shapeSlot.innerHTML = SHAPE_SLOT_SVGS[st.shapeKind];
      }

      document.querySelectorAll('#pcViewerPenSubPop [data-v-width]').forEach((c) => {
        c.classList.toggle('active', Math.abs(parseFloat(c.getAttribute('data-v-width')) - st.widthNorm) < 0.0005);
      });
      const btnDashed = document.getElementById('btnPcVPenDashed');
      if (btnDashed) btnDashed.classList.toggle('active', Boolean(st.dashed));
      document.querySelectorAll('[data-v-shape]').forEach((c) => {
        c.classList.toggle('active', st.tool === 'shape' && c.getAttribute('data-v-shape') === st.shapeKind);
      });

      if (st.pillMods) {
        Object.keys(st.pillMods).forEach((modKey) => {
          const isOn = Boolean(st.pillMods[modKey]);
          const chip = document.querySelector(`[data-pc-pill-mod="${modKey}"]`);
          if (chip) chip.classList.toggle('active', isOn);
          const sec = document.getElementById(`pcVPillSec_${modKey}`);
          if (sec) sec.style.display = isOn ? 'flex' : 'none';
        });
      }

      const curIdx = this._viewerSlideIdx || 0;
      const canUndo = Array.isArray(st.strokes) && st.strokes.some((s) => Number(s.slideIdx) === curIdx);
      const canRedo = Array.isArray(st.redoStack) && st.redoStack.some((s) => Number(s.slideIdx) === curIdx);
      ['btnPcVUndo', 'btnPcVPillUndo'].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.disabled = !canUndo;
      });
      ['btnPcVRedo'].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.disabled = !canRedo;
      });

      // 우상단 음성 3상태 동기화 (idle ➔ recording ➔ ready 미리듣기)
      const isRecording = Boolean(st.mediaRecorder);
      const isReady = Boolean(!isRecording && st.finalizedAudio && st.finalizedAudio.hasAudio);
      const btnMicIdle = document.getElementById('btnPcVRecStart');
      const recPill = document.getElementById('pcViewerActiveRecPill');
      const readyPill = document.getElementById('pcViewerReadyRecPill');
      const lblReadyDur = document.getElementById('lblPcVRecReadyDur');
      const icoReadyPlay = document.getElementById('icoPcVRecReadyPlay');
      if (btnMicIdle) btnMicIdle.style.display = (!isRecording && !isReady) ? 'inline-flex' : 'none';
      if (recPill) recPill.classList.toggle('show', isRecording);
      if (readyPill) readyPill.classList.toggle('show', isReady);
      if (isReady && lblReadyDur) {
        lblReadyDur.textContent = this._formatPenchatCompactDuration(st.finalizedAudio.durationMs, false) || '0:01';
      }
      if (icoReadyPlay) {
        icoReadyPlay.textContent = st.isPreviewPlaying ? '⏸' : '▶';
      }

      const draftCnt = Array.isArray(st.strokes) ? st.strokes.length : 0;
      const hasAudioReady = Boolean(isReady || this._getPenchatReplyRecElapsedMs() >= 400);
      const hasDraft = draftCnt > 0 || hasAudioReady || isRecording;
      const btnUpdate = document.getElementById('btnPcVOpenUpdate');
      const lblUpdate = document.getElementById('lblPcVUpdateBtn');
      if (btnUpdate && lblUpdate) {
        btnUpdate.classList.toggle('has-draft', hasDraft);
        btnUpdate.disabled = Boolean(st.submitting);
        if (st.submitting) {
          lblUpdate.textContent = '올리는 중...';
        } else {
          lblUpdate.textContent = draftCnt > 0 ? `✓ 올리기 (${draftCnt})` : '✓ 올리기';
        }
      }
    }

    closePenchatViewerUpdateModal() {
      // 모달 없는 원탭 업데이트로 전환됨 (레거시 호출 안전 호환 스텁)
    }

    handlePenchatViewerUpdateBtnClick() {
      this._closePenchatViewerPopovers();
      this.commitPenchatViewerReply();
    }

    async commitPenchatViewerReply() {
      const st = this._pcReplyState;
      const pkg = this._viewerPkg;
      if (!st || !st.active || st.submitting || !pkg) return;
      if (pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked) {
        this._showPenchatViewerActionToast({ text: '🔒 마감된 보드입니다' });
        return;
      }

      this._stopPenchatReplyPreviewAudio();
      const elapsedPreview = (st.finalizedAudio && st.finalizedAudio.hasAudio)
        ? st.finalizedAudio.durationMs
        : this._getPenchatReplyRecElapsedMs();
      if (st.strokes.length === 0 && elapsedPreview < 400 && !st.mediaRecorder) {
        if (st.uiMode !== 'reply') this.enterPenchatViewerReplyMode();
        else this.setPenchatViewerReplyTool('pen');
        this._showPenchatViewerActionToast({ text: '✏️ 종이 위에 필기하거나 [음성]을 녹음한 뒤 올려주세요' });
        return;
      }

      st.submitting = true;
      this._syncPenchatReplyToolbarUI();

      try {
        const audRes = await this._finalizePenchatReplyAudioDataUrl();
        const hasAudio = Boolean(audRes.hasAudio && audRes.audioDataUrl);
        if (st.strokes.length === 0 && !hasAudio) {
          st.submitting = false;
          this._syncPenchatReplyToolbarUI();
          this._showPenchatViewerActionToast({ text: '✏️ 필기나 1초 이상의 음성을 남긴 뒤 올려주세요' });
          return;
        }

        const boardShortId = this._resolvePenchatViewerBoardShortId(pkg);
        const nextFallbackSeq = ((pkg._penchatBoardClips && pkg._penchatBoardClips.length) || 1) + 1;

        const cleanStrokes = st.strokes.map((s) => ({
          id: s.id,
          slideIdx: s.slideIdx,
          tool: s.tool,
          color: s.color,
          widthNorm: s.widthNorm,
          dashed: Boolean(s.dashed),
          isGeometricShape: Boolean(s.isGeometricShape),
          preExistingInClip: !hasAudio || Boolean(s.preExistingInClip),
          tStart: hasAudio && !s.preExistingInClip ? s.tStart : null,
          tEnd: hasAudio && !s.preExistingInClip ? s.tEnd : null,
          points: s.points
        }));
        const cleanLasers = hasAudio ? st.laserStrokes : [];
        const cleanPageTimeline = hasAudio ? st.pageTimeline : [];

        let committedClip = null;
        if (boardShortId) {
          const clipPayload = {
            authorName: '',
            memoText: '',
            color: st.color,
            hasAudio,
            durationMs: hasAudio ? audRes.durationMs : 0,
            audioMimeType: hasAudio ? audRes.mimeType : '',
            strokes: cleanStrokes,
            laserStrokes: cleanLasers,
            pageTimeline: cleanPageTimeline
          };
          const rawAudioMap = hasAudio
            ? { audioDataUrl: audRes.audioDataUrl, mimeType: audRes.mimeType, durationMs: audRes.durationMs }
            : null;
          const upRes = await this.appendPenchatBoardClip(boardShortId, clipPayload, rawAudioMap, {
            expireAtMs: Number(pkg.expiresAt) || 0
          });
          committedClip = this._normalizeLoadedBoardClip({
            ...upRes.clip,
            clipSeq: upRes.seq,
            _cachedAudioDataUrl: hasAudio ? audRes.audioDataUrl : ''
          });
          pkg._pcLastKnownRtdbSeq = Math.max(Number(pkg._pcLastKnownRtdbSeq) || 1, upRes.seq);
        } else {
          committedClip = this._normalizeLoadedBoardClip({
            clipSeq: nextFallbackSeq,
            authorName: '',
            memoText: '',
            color: st.color,
            hasAudio,
            durationMs: hasAudio ? audRes.durationMs : 0,
            audioMimeType: hasAudio ? audRes.mimeType : '',
            inlineAudioDataUrl: hasAudio ? audRes.audioDataUrl : '',
            _cachedAudioDataUrl: hasAudio ? audRes.audioDataUrl : '',
            strokes: cleanStrokes,
            laserStrokes: cleanLasers,
            pageTimeline: cleanPageTimeline,
            createdAt: Date.now()
          });
        }

        this._ensurePenchatViewerPkgClipModel(pkg);
        pkg._penchatBoardClips.push(committedClip);
        pkg._penchatBoardClips.sort((a, b) => (a.clipSeq || 0) - (b.clipSeq || 0));

        // 드래프트 초기화 후 깨끗한 확인(view) 모드로 복귀 & 최신 전체 합본 표시
        st.submitting = false;
        st.uiMode = 'view';
        st.strokes = [];
        st.redoStack = [];
        st.laserStrokes = [];
        st.liveLasers = [];
        st.curStroke = null;
        st.curShapePreview = null;
        st.curLaser = null;
        st.recStartedOnce = false;
        st.recAccumMs = 0;
        st.finalizedAudio = null;
        st.mockAudioDataUrl = '';
        st.tool = 'pan';
        st.color = PENCHAT_COLLAB_AUTO_COLORS[pkg._penchatBoardClips.length % PENCHAT_COLLAB_AUTO_COLORS.length];
        this._pcSelectedClipSeq = null;

        const curIdx = this._viewerSlideIdx || 0;
        this._syncPenchatViewerDietChrome(pkg, curIdx);
        if (pkg.playlistSlides && pkg.playlistSlides[curIdx]) {
          this._renderSmartViewerHotspots(pkg.playlistSlides[curIdx], curIdx);
        }

        this._showPenchatViewerActionToast({
          text: `✓ #${committedClip.clipSeq} 업데이트 완료! 같은 링크에 바로 반영되었습니다`,
          allowKakaoShare: Boolean(boardShortId)
        });
      } catch (err) {
        st.submitting = false;
        this._syncPenchatReplyToolbarUI();
        if (err && (err.code === 'BOARD_LOCKED' || Number(err.httpStatus) === 403)) {
          if (pkg._penchatBoardMeta) pkg._penchatBoardMeta.isLocked = true;
          this.cancelPenchatViewerReplyMode();
          this._showPenchatViewerActionToast({ text: '🔒 보드가 마감되어 더 이상 업데이트할 수 없습니다' });
        } else {
          this._showPenchatViewerActionToast({ text: '네트워크 지연으로 올리지 못했습니다. 다시 시도해 주세요.' });
        }
      }
    }

    _togglePenchatViewerFloatingPopover(popId, anchorBtn = null) {
      const pop = document.getElementById(popId);
      if (!pop) return;
      const wasOpen = pop.classList.contains('show');
      this._closePenchatViewerPopovers();
      if (wasOpen) return;

      if (anchorBtn && typeof anchorBtn.getBoundingClientRect === 'function') {
        const r = anchorBtn.getBoundingClientRect();
        const vw = (typeof window !== 'undefined' && window.innerWidth) || 1024;
        if (popId === 'pcViewerPenSubPop' || popId === 'pcViewerShapeSubPop' || popId === 'pcViewerMobileColorPop') {
          const cx = Math.max(120, Math.min(vw - 120, Math.round(r.left + r.width * 0.5)));
          pop.style.left = `${cx}px`;
        } else {
          const maxL = Math.max(8, vw - (popId === 'pcViewerBizPopover' ? 388 : 230));
          pop.style.left = `${Math.max(8, Math.min(maxL, Math.round(r.left)))}px`;
          pop.style.top = `${Math.round(r.bottom + 7)}px`;
        }
        anchorBtn.classList.add('is-open');
      }
      pop.classList.add('show');
    }

    _showPenchatViewerActionToast(opts = null) {
      const box = document.getElementById('pcViewerActionToast');
      if (!box || !opts) return;
      if (this._pcActionToastTimer) {
        clearTimeout(this._pcActionToastTimer);
        this._pcActionToastTimer = null;
      }

      box.innerHTML = '';
      const txtSpan = document.createElement('span');
      txtSpan.className = 'pc-viewer-toast-text';
      txtSpan.textContent = String(opts.text || '');
      box.appendChild(txtSpan);

      let durationMs = 2600;

      if (opts.playClipSeq && Number(opts.playClipSeq) >= 1) {
        durationMs = 5500;
        const btnPlay = document.createElement('button');
        btnPlay.type = 'button';
        btnPlay.className = 'pc-viewer-toast-chip is-accent';
        btnPlay.textContent = '▶ 바로 듣기';
        btnPlay.onclick = (e) => {
          e.stopPropagation();
          box.classList.remove('show');
          this.playPenchatViewerBoardClip(Number(opts.playClipSeq), null, null);
        };
        box.appendChild(btnPlay);
      }

      if (opts.allowKakaoShare) {
        durationMs = Math.max(durationMs, 5800);
        const btnShare = document.createElement('button');
        btnShare.type = 'button';
        btnShare.className = 'pc-viewer-toast-chip';
        btnShare.textContent = '💬 카톡 알리기';
        btnShare.onclick = async (e) => {
          e.stopPropagation();
          const sid = this._resolvePenchatViewerBoardShortId(this._viewerPkg);
          const isLocalHost = typeof window !== 'undefined' && window.location && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
          const shareUrl = sid
            ? (isLocalHost ? `${window.location.origin}${window.location.pathname}?s=${sid}` : `${this.getPublicShareBaseUrl()}?s=${sid}`)
            : window.location.href;
          const msg = '[펜챗] 보내주신 보드에 새 내용을 업데이트했습니다.';
          if (navigator.share) {
            try {
              await navigator.share({ title: msg, text: msg, url: shareUrl });
              box.classList.remove('show');
              return;
            } catch (_) { }
          }
          const copyText = `${msg}\n${shareUrl}`;
          if (typeof this._copyTextToClipboardReliable === 'function') {
            await this._copyTextToClipboardReliable(copyText).catch(() => false);
          }
          this._showPenchatViewerActionToast({ text: '✓ 알림 메시지와 보드 링크가 복사되었습니다' });
        };
        box.appendChild(btnShare);
      }

      box.classList.add('show');
      this._pcActionToastTimer = setTimeout(() => {
        box.classList.remove('show');
      }, durationMs);
    }

    _bindPenchatCollabCanvasEvents(cv) {
      if (!cv || cv._pcReplyEventsBound) return;
      cv._pcReplyEventsBound = true;

      const touchMap = new Map();
      let activeDrawPointerId = null;
      let touchTentative = false;
      let touchDownMaxMovePx = 0;
      let pinchActive = false;
      let pinchStartDist = 0;
      let pinchStartMidX = 0;
      let pinchStartMidY = 0;
      let pinchStartZoom = 1;
      let pinchStartPanX = 0;
      let pinchStartPanY = 0;

      const getNormPt = (e) => {
        const r = cv.getBoundingClientRect();
        const nx = Math.max(0.001, Math.min(0.999, (e.clientX - r.left) / Math.max(1, r.width)));
        const ny = Math.max(0.001, Math.min(0.999, (e.clientY - r.top) / Math.max(1, r.height)));
        return {
          nx: Number(nx.toFixed(4)),
          ny: Number(ny.toFixed(4)),
          p: typeof e.pressure === 'number' && e.pressure > 0 ? Number(e.pressure.toFixed(2)) : 0.5
        };
      };

      const eraseDraftAt = (nx, ny) => {
        const st = this._pcReplyState;
        if (!st || !st.active) return;
        const curIdx = this._viewerSlideIdx || 0;
        const before = st.strokes.length;
        st.strokes = st.strokes.filter((s) => {
          if (!s || Number(s.slideIdx) !== curIdx || !Array.isArray(s.points)) return true;
          return !s.points.some((p) => Math.hypot(p.nx - nx, p.ny - ny) < 0.032);
        });
        if (st.strokes.length !== before) {
          st.redoStack = [];
          this._syncPenchatReplyToolbarUI();
          this._paintPenchatCollabCanvas();
          this._refreshPenchatViewerThumbnails(this._viewerPkg, curIdx);
        } else {
          const clips = (this._viewerPkg && Array.isArray(this._viewerPkg._penchatBoardClips)) ? this._viewerPkg._penchatBoardClips : [];
          let hitLocked = clips.some((c) => c && !c.isOrigin && c.visible !== false && Array.isArray(c.strokes) && c.strokes.some((s) => s && Number(s.slideIdx) === curIdx && Array.isArray(s.points) && s.points.some((p) => Math.hypot(p.nx - nx, p.ny - ny) < 0.03)));
          if (!hitLocked && (!clips[0] || clips[0].visible !== false)) {
            const sl = this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides) ? this._viewerPkg.playlistSlides[curIdx] : null;
            if (sl && sl.historyJson) {
              try {
                const hObj = typeof sl.historyJson === 'string' ? JSON.parse(sl.historyJson) : sl.historyJson;
                const rawStrokes = hObj && Array.isArray(hObj.inkStrokes) ? hObj.inkStrokes : [];
                const pbd = sl.pdfPageBoardData || null;
                if (rawStrokes.length > 0) {
                  if (pbd && Number(pbd.mathW) > 0 && Number(pbd.mathH) > 0) {
                    const mw = Number(pbd.mathW), mh = Number(pbd.mathH);
                    const minX = -mw * 0.5, maxY = mh * 0.5;
                    hitLocked = rawStrokes.some((os) => os && Array.isArray(os.points) && os.points.some((pt) => pt && Math.hypot(((pt.x - minX) / mw) - nx, ((maxY - pt.y) / mh) - ny) < 0.032));
                  } else {
                    const sb = sl.viewerSmartBounds || null;
                    const bz = (hObj && Number(hObj.boardZoom) > 0) ? Number(hObj.boardZoom) : 1.0;
                    const bOffX = (hObj && Number(hObj.boardZoomOffsetX)) || 0;
                    const bOffY = (hObj && Number(hObj.boardZoomOffsetY)) || 0;
                    const bPanX = (hObj && Number(hObj.boardPanX)) || 0;
                    const bPanY = (hObj && Number(hObj.boardPanY)) || 0;
                    const fbW = (sl._viewerBakedStageW >= 320 ? sl._viewerBakedStageW : 0) || (hObj && Number(hObj.authorStageW) >= 320 ? Number(hObj.authorStageW) : 1280);
                    const fbH = (sl._viewerBakedStageH >= 240 ? sl._viewerBakedStageH : 0) || (hObj && Number(hObj.authorStageH) >= 240 ? Number(hObj.authorStageH) : 720);
                    const cropX = (sb && Number.isFinite(sb.x)) ? sb.x : 0;
                    const cropY = (sb && Number.isFinite(sb.y)) ? sb.y : 0;
                    const cropW = Math.max(10, (sb && sb.width > 0) ? sb.width : fbW);
                    const cropH = Math.max(10, (sb && sb.height > 0) ? sb.height : fbH);
                    hitLocked = rawStrokes.some((os) => os && Array.isArray(os.points) && os.points.some((pt) => pt && Math.hypot((((pt.x * bz + bOffX + bPanX) - cropX) / cropW) - nx, (((pt.y * bz + bOffY + bPanY) - cropY) / cropH) - ny) < 0.034));
                  }
                }
              } catch (_) { }
            }
          }
          if (hitLocked && (!this._lastLockedEraseHintAt || performance.now() - this._lastLockedEraseHintAt > 2200)) {
            this._lastLockedEraseHintAt = performance.now();
            this._showPenchatViewerActionToast({ text: '🛡️ 기존 참여자의 기록은 보호되어 지워지지 않습니다' });
          }
        }
      };

      const beginSingleDraw = (e) => {
        const st = this._pcReplyState;
        if (!st || !st.active || st.tool === 'pan') return;
        activeDrawPointerId = e.pointerId;
        const pt = getNormPt(e);
        const curIdx = this._viewerSlideIdx || 0;

        if (st.tool === 'eraser') {
          st.drawing = true;
          st.curStroke = null;
          st.curShapePreview = null;
          st.curLaser = null;
          eraseDraftAt(pt.nx, pt.ny);
          return;
        }

        const tNow = this._getPenchatReplyRecElapsedMs();
        if (st.tool === 'laser') {
          const ls = {
            id: `ls_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            slideIdx: curIdx,
            tStart: tNow,
            tEnd: tNow,
            points: [{ ...pt, t: tNow }],
            _releasedPerf: 0
          };
          st.drawing = true;
          st.curLaser = ls;
          st.liveLasers.push(ls);
          this._paintPenchatCollabCanvas();
          return;
        }

        if (st.tool === 'shape') {
          st.drawing = true;
          st.curShapePreview = { startPt: pt, tStart: st.recStartedOnce ? tNow : null };
          st.curStroke = {
            id: `sh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            slideIdx: curIdx,
            tool: 'pen',
            isGeometricShape: true,
            color: st.color,
            widthNorm: st.widthNorm || 0.0052,
            dashed: Boolean(st.dashed),
            preExistingInClip: !st.recStartedOnce,
            tStart: st.recStartedOnce ? tNow : null,
            tEnd: st.recStartedOnce ? tNow : null,
            points: this._buildNormalizedShapePoints(st.shapeKind || 'rect', pt, pt, st.recStartedOnce ? tNow : null)
          };
          this._paintPenchatCollabCanvas();
          return;
        }

        const isHl = st.tool === 'hl';
        st.drawing = true;
        st.curShapePreview = null;
        st.curStroke = {
          id: `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          slideIdx: curIdx,
          tool: isHl ? 'hl' : 'pen',
          color: isHl ? '#facc15' : st.color,
          widthNorm: isHl ? 0.026 : (st.widthNorm || 0.0052),
          dashed: !isHl && Boolean(st.dashed),
          preExistingInClip: !st.recStartedOnce,
          tStart: st.recStartedOnce ? tNow : null,
          tEnd: st.recStartedOnce ? tNow : null,
          points: [{ ...pt, ...(st.recStartedOnce ? { t: tNow } : {}) }]
        };
        this._paintPenchatCollabCanvas();
      };

      let stylusPanPointerId = null;
      let stylusPanStartX = 0;
      let stylusPanStartY = 0;
      let stylusPanOrigX = 0;
      let stylusPanOrigY = 0;

      cv.addEventListener('pointerdown', (e) => {
        const st = this._pcReplyState;
        if (!st || !st.active || st.uiMode !== 'reply' || st.tool === 'pan') return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        // 패드(Apple Pencil · S-Pen) 스타일러스 감지 시 자동 팜 리젝션 활성화 (펜 = 필기 / 손가락 = 화면이동·핀치줌)
        if (e.pointerType === 'pen') {
          this._pcStylusDetected = true;
        }

        e.preventDefault();
        e.stopPropagation();
        this._closePenchatViewerPopovers();

        if (e.pointerType === 'touch') {
          touchMap.set(e.pointerId, { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY });
          if (touchMap.size === 1) {
            pinchActive = false;
            if (this._pcStylusDetected) {
              stylusPanPointerId = e.pointerId;
              stylusPanStartX = e.clientX;
              stylusPanStartY = e.clientY;
              stylusPanOrigX = this._viewerPanX || 0;
              stylusPanOrigY = this._viewerPanY || 0;
              try { cv.setPointerCapture(e.pointerId); } catch (_) { }
              return;
            }
            touchTentative = true;
            touchDownMaxMovePx = 0;
            try { cv.setPointerCapture(e.pointerId); } catch (_) { }
            beginSingleDraw(e);
          } else if (touchMap.size === 2) {
            stylusPanPointerId = null;
            if (touchTentative && touchDownMaxMovePx < 16) {
              st.drawing = false;
              if (st.curLaser) {
                st.liveLasers = st.liveLasers.filter((x) => x !== st.curLaser);
                st.curLaser = null;
              }
              st.curStroke = null;
              st.curShapePreview = null;
              this._paintPenchatCollabCanvas();
            } else if (activeDrawPointerId !== null) {
              this._commitActiveReplyDraftStroke();
            }
            activeDrawPointerId = null;
            touchTentative = false;
            pinchActive = true;
            const pts = Array.from(touchMap.values());
            pinchStartDist = Math.max(24, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
            pinchStartMidX = (pts[0].x + pts[1].x) * 0.5;
            pinchStartMidY = (pts[0].y + pts[1].y) * 0.5;
            pinchStartZoom = this._viewerZoom || 1.0;
            pinchStartPanX = this._viewerPanX || 0;
            pinchStartPanY = this._viewerPanY || 0;
            try { cv.setPointerCapture(e.pointerId); } catch (_) { }
          }
          return;
        }

        pinchActive = false;
        touchTentative = false;
        stylusPanPointerId = null;
        try { cv.setPointerCapture(e.pointerId); } catch (_) { }
        beginSingleDraw(e);
      });

      cv.addEventListener('pointermove', (e) => {
        const st = this._pcReplyState;
        if (!st || !st.active || st.uiMode !== 'reply' || st.tool === 'pan') return;

        if (e.pointerType === 'touch' && touchMap.has(e.pointerId)) {
          e.preventDefault();
          e.stopPropagation();
          const prev = touchMap.get(e.pointerId);
          prev.x = e.clientX;
          prev.y = e.clientY;
          if (pinchActive && touchMap.size >= 2) {
            const pts = Array.from(touchMap.values());
            const dist = Math.max(24, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
            const midX = (pts[0].x + pts[1].x) * 0.5;
            const midY = (pts[0].y + pts[1].y) * 0.5;
            const minZ = this._viewerMinZoom || 0.6;
            const maxZ = this._viewerMaxZoom || 3.5;
            const nextZoom = Math.max(minZ, Math.min(maxZ, pinchStartZoom * (dist / pinchStartDist)));
            const vp = document.getElementById('smartNoteViewerViewport');
            if (vp) {
              const rect = vp.getBoundingClientRect();
              const cx = rect.left + rect.width * 0.5;
              const cy = rect.top + rect.height * 0.5;
              const ratio = nextZoom / Math.max(0.1, pinchStartZoom);
              this._viewerZoom = nextZoom;
              this._viewerPanX = (midX - cx) - ((pinchStartMidX - cx - pinchStartPanX) * ratio);
              this._viewerPanY = (midY - cy) - ((pinchStartMidY - cy - pinchStartPanY) * ratio);
              if (typeof this._clampSmartViewerPan === 'function') this._clampSmartViewerPan();
              this._applySmartViewerTransform();
            }
            return;
          }
          if (this._pcStylusDetected && e.pointerId === stylusPanPointerId && touchMap.size === 1) {
            const dx = e.clientX - stylusPanStartX;
            const dy = e.clientY - stylusPanStartY;
            if (Math.hypot(dx, dy) > 6) {
              this._viewerPanX = stylusPanOrigX + dx;
              this._viewerPanY = stylusPanOrigY + dy;
              if (typeof this._clampSmartViewerPan === 'function') this._clampSmartViewerPan();
              this._applySmartViewerTransform();
            }
            return;
          }
          touchDownMaxMovePx = Math.max(touchDownMaxMovePx, Math.hypot(e.clientX - prev.startX, e.clientY - prev.startY));
          if (touchDownMaxMovePx >= 16) touchTentative = false;
        }

        if (!st.drawing || e.pointerId !== activeDrawPointerId) return;
        e.preventDefault();
        e.stopPropagation();

        const pt = getNormPt(e);
        if (st.tool === 'eraser') {
          eraseDraftAt(pt.nx, pt.ny);
          return;
        }

        const tNow = this._getPenchatReplyRecElapsedMs();
        if (st.tool === 'laser' && st.curLaser) {
          const last = st.curLaser.points[st.curLaser.points.length - 1];
          if (!last || Math.hypot(pt.nx - last.nx, pt.ny - last.ny) >= 0.0018) {
            st.curLaser.points.push({ ...pt, t: tNow });
            st.curLaser.tEnd = Math.max(st.curLaser.tStart + 60, tNow);
            this._paintPenchatCollabCanvas();
          }
          return;
        }

        if (st.tool === 'shape' && st.curStroke && st.curShapePreview) {
          st.curStroke.points = this._buildNormalizedShapePoints(
            st.shapeKind || 'rect',
            st.curShapePreview.startPt,
            pt,
            st.recStartedOnce ? tNow : null
          );
          if (st.recStartedOnce && typeof st.curStroke.tStart === 'number') {
            st.curStroke.tEnd = Math.max(st.curStroke.tStart + 80, tNow);
          }
          this._paintPenchatCollabCanvas();
          return;
        }

        if (st.curStroke) {
          const last = st.curStroke.points[st.curStroke.points.length - 1];
          if (!last || Math.hypot(pt.nx - last.nx, pt.ny - last.ny) >= 0.0015) {
            st.curStroke.points.push({ ...pt, ...(st.recStartedOnce ? { t: tNow } : {}) });
            if (st.recStartedOnce && typeof st.curStroke.tStart === 'number') {
              st.curStroke.tEnd = Math.max(st.curStroke.tStart + 80, tNow);
            }
            this._paintPenchatCollabCanvas();
          }
        }
      });

      const finishPointer = (e) => {
        if (e.pointerType === 'touch') {
          touchMap.delete(e.pointerId);
          if (e.pointerId === stylusPanPointerId) stylusPanPointerId = null;
          if (touchMap.size === 0) pinchActive = false;
        }
        if (e.pointerId === activeDrawPointerId) {
          e.stopPropagation();
          this._commitActiveReplyDraftStroke();
          activeDrawPointerId = null;
          touchTentative = false;
        }
      };

      cv.addEventListener('pointerup', finishPointer);
      cv.addEventListener('pointercancel', finishPointer);
    }

    _commitActiveReplyDraftStroke() {
      const st = this._pcReplyState;
      if (!st) return;
      st.drawing = false;
      if (st.curLaser) {
        st.curLaser._releasedPerf = performance.now();
        if (st.curLaser.points.length >= 2 && st.recStartedOnce) {
          st.laserStrokes.push({
            id: st.curLaser.id,
            slideIdx: st.curLaser.slideIdx,
            tStart: st.curLaser.tStart,
            tEnd: Math.max(st.curLaser.tStart + 80, st.curLaser.tEnd),
            points: st.curLaser.points
          });
        }
        st.curLaser = null;
      }
      if (st.curStroke) {
        if (st.curStroke.points.length === 1) {
          const p0 = st.curStroke.points[0];
          st.curStroke.points.push({
            ...p0,
            nx: Math.min(0.999, Number((p0.nx + 0.0018).toFixed(4))),
            ny: Math.min(0.999, Number((p0.ny + 0.0018).toFixed(4)))
          });
        }
        if (st.curStroke.points.length >= 2) {
          st.strokes.push(st.curStroke);
          st.redoStack = [];
        }
        st.curStroke = null;
        st.curShapePreview = null;
      }
      this._syncPenchatReplyToolbarUI();
      this._paintPenchatCollabCanvas();
      this._refreshPenchatViewerThumbnails(this._viewerPkg, this._viewerSlideIdx || 0);
    }

    _injectPenchatViewerTapToHearDOM() {
      const overlay = document.getElementById('smartNoteViewerOverlay');
      const viewerViewport = document.getElementById('smartNoteViewerViewport');
      const viewerStage = document.getElementById('smartNoteViewerStage');
      const hotspotsEl = document.getElementById('smartNoteViewerHotspots');

      // 0) 멀티클립 누적 필기 & 라이브 드로잉 벡터 오버레이 캔버스
      if (viewerStage && !document.getElementById('pcViewerCollabCanvas')) {
        const collabCv = document.createElement('canvas');
        collabCv.id = 'pcViewerCollabCanvas';
        collabCv.className = 'pc-viewer-collab-canvas';
        collabCv.style.display = 'none';
        if (hotspotsEl) {
          viewerStage.insertBefore(collabCv, hotspotsEl);
        } else {
          viewerStage.appendChild(collabCv);
        }
        this._bindPenchatCollabCanvasEvents(collabCv);
      }

      if (viewerViewport && !viewerViewport._pcClosePopBound) {
        viewerViewport._pcClosePopBound = true;
        let vpTapStart = null;
        viewerViewport.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'pen') this._pcStylusDetected = true;
          this._closePenchatViewerPopovers();
          vpTapStart = { x: e.clientX, y: e.clientY, target: e.target };
        });
        viewerViewport.addEventListener('pointerup', (e) => {
          if (!vpTapStart) return;
          const dist = Math.hypot(e.clientX - vpTapStart.x, e.clientY - vpTapStart.y);
          const tappedEl = vpTapStart.target;
          vpTapStart = null;
          if (dist < 6 && Number.isInteger(this._pcSelectedClipSeq)) {
            const isHotspot = tappedEl && tappedEl.closest && tappedEl.closest('.viewer-audio-stroke-hotspot, button, .pc-v-chrome-el');
            if (!isHotspot && (!this._pcReplyState || this._pcReplyState.uiMode !== 'reply')) {
              this._pcSelectedClipSeq = null;
              const curIdx = this._viewerSlideIdx || 0;
              this._syncPenchatViewerDietChrome(this._viewerPkg, curIdx);
              if (this._viewerPkg && this._viewerPkg.playlistSlides && this._viewerPkg.playlistSlides[curIdx]) {
                this._renderSmartViewerHotspots(this._viewerPkg.playlistSlides[curIdx], curIdx);
              }
            }
          }
        });
      }

      if (!overlay || document.getElementById('pcViewerTopBarRow')) return;

      const stopBubble = (el) => {
        if (!el) return;
        el.addEventListener('pointerdown', (e) => e.stopPropagation());
        el.addEventListener('click', (e) => e.stopPropagation());
      };

      // 1) 좌측 세로 페이지 썸네일 레일 (본 프로그램 #penchatThumbBar 동일)
      const thumbRail = document.createElement('aside');
      thumbRail.id = 'pcViewerThumbRail';
      thumbRail.className = 'pc-v-thumb-rail pc-v-chrome-el';
      stopBubble(thumbRail);
      overlay.appendChild(thumbRail);

      // 2) 상단 단일 1열 헤더 (#pcViewerTopBarRow — PC·스마트폰 모두 단 1줄!)
      const topBarRow = document.createElement('div');
      topBarRow.id = 'pcViewerTopBarRow';
      topBarRow.className = 'pc-v-top-bar-row pc-v-chrome-el';
      topBarRow.innerHTML = `
        <div class="pc-v-top-left-group">
          <div id="pcViewerTopLeftMain" class="pc-v-island pc-v-top-left-main">
            <button type="button" id="btnPcViewerMenu" class="pc-icon-btn" style="width:31px;height:30px;" title="보드 메뉴">
              <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
            </button>
            <div id="sepPcViewerBiz" class="pc-v-sep" style="display:none;"></div>
            <div id="pcViewerBizChipWrap" style="display:none;">
              <button type="button" id="btnPcViewerBizChip" class="pc-v-biz-inline-btn" title="보낸 분 명함 · 연락처 보기">
                <span id="lblPcVBizAvatar" class="pc-v-biz-avatar">P</span>
                <span id="lblPcVBizTitle" class="pc-v-biz-inline-name">담당자</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="color:#94a3b8;"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </div>

          <div id="pcViewerReplyPageIsland" class="pc-v-island pc-v-reply-page-island" style="display:none;">
            <button type="button" id="btnPcVReplyThumbToggle" class="pc-thumb-toggle-btn" title="페이지 목록 열기/닫기">
              <span id="lblPcVReplySlideCounter">1 / 1</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>

          <div id="pcViewerTurnIsland" class="pc-v-island pc-v-turn-island" style="display:none;"></div>
        </div>

        <div id="pcViewerTopRightIsland" class="pc-v-island pc-v-top-right-island">
          <div id="pcViewerTopRightViewCluster" class="pc-v-tr-subcluster">
            <button type="button" id="btnPcVThumbToggle" class="pc-thumb-toggle-btn" style="display:none;" title="페이지 썸네일 바 접기/펼치기">
              <span id="lblPcVSlideCounter">1 / 1</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div id="pcViewerLockedGroup" class="pc-v-locked-group">
              <span class="pc-v-locked-tag">🔒 마감됨</span>
              <button type="button" id="btnPcVLockedPdf" class="pc-v-pdf-solid-btn" title="누적된 필기를 합쳐 최종 합의본 PDF로 저장">📄 PDF</button>
            </div>
            <button type="button" id="btnPcVFullscreen" class="pc-icon-btn" style="width:30px;height:30px;" title="전체화면 전환">
              <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
            </button>
            <button type="button" id="btnPcVClosePreview" class="pc-icon-btn" style="width:30px;height:30px;display:none;" title="미리보기 닫고 작업실로 돌아가기 (ESC)">
              <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div id="pcViewerTopRightReplyCluster" class="pc-v-tr-subcluster" style="display:none;">
            <button type="button" id="btnPcVCancelReply" class="pc-v-cancel-reply-btn" title="필기·답장 취소">취소</button>

            <button type="button" id="btnPcVRecStart" class="pc-weapon-btn pc-weapon-rec pc-v-reply-mic-btn" title="내 필기에 음성 설명을 함께 녹음합니다">
              <span class="pc-rec-dot"></span>
              <span>음성</span>
            </button>

            <div id="pcViewerActiveRecPill" class="pc-v-rec-pill">
              <span class="pc-pulse-dot"></span>
              <span id="lblPcVRecTimer" class="pc-rec-timer">00:00</span>
              <button type="button" id="btnPcVRecPause" class="pc-rec-pause-btn" title="일시정지 / 이어녹화">
                <svg id="icoPcVRecPause" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="4.5" height="16" rx="1.2"/><rect x="14.5" y="4" width="4.5" height="16" rx="1.2"/></svg>
              </button>
              <button type="button" id="btnPcVRecFinishReady" class="pc-rec-stop-copy-btn" title="음성 녹음 완료 후 미리듣기">
                <span>■ 완료</span>
              </button>
            </div>

            <div id="pcViewerReadyRecPill" class="pc-v-ready-rec-pill">
              <button type="button" id="btnPcVRecPreviewPlay" class="pc-v-ready-play-btn" title="방금 녹음한 내 음성 미리듣기">
                <span id="icoPcVRecReadyPlay">▶</span>
                <span id="lblPcVRecReadyDur">0:01</span>
              </button>
              <button type="button" id="btnPcVRecClearReset" class="pc-v-ready-reset-btn" title="음성 비우고 다시 녹음">↺</button>
            </div>

            <button type="button" id="btnPcVOpenUpdate" class="pc-v-update-btn" title="입력창 없이 현재 공유 보드에 즉시 올립니다">
              <span id="lblPcVUpdateBtn">✓ 올리기</span>
            </button>
          </div>
        </div>
      `;
      stopBubble(topBarRow);
      overlay.appendChild(topBarRow);

      // 3) 좌상단 팝오버 2종 ([☰ 메뉴] · [상세 명함])
      const menuPop = document.createElement('div');
      menuPop.id = 'pcViewerMenuPopover';
      menuPop.className = 'pc-v-floating-pop pc-v-menu-pop';
      menuPop.innerHTML = `
        <button type="button" id="btnPcVMenuExportPdf" class="pc-pop-item">
          <span class="pc-pop-item-left">
            <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>
            <span>합본 PDF 저장</span>
          </span>
          <span id="lblPcVMenuPdfTag" class="pc-kbd-tag">1p</span>
        </button>
        <button type="button" id="btnPcVMenuCopyLink" class="pc-pop-item">
          <span class="pc-pop-item-left">
            <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
            <span>링크 복사</span>
          </span>
        </button>
        <div id="sepPcVMenuLock" class="pc-pop-sep" style="display:none;"></div>
        <button type="button" id="btnPcVMenuLock" class="pc-pop-item" style="display:none;">
          <span class="pc-pop-item-left">
            <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
            <span id="lblPcVMenuLock">보드 마감 잠금</span>
          </span>
          <span class="pc-kbd-tag">생성자</span>
        </button>
        <div class="pc-pop-sep"></div>
        <button type="button" id="btnPcVMenuBackEdit" class="pc-pop-item" style="display:none;">
          <span class="pc-pop-item-left">
            <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg></span>
            <span>작업실로 돌아가기</span>
          </span>
        </button>
        <button type="button" id="btnPcVMenuNewBoard" class="pc-pop-item">
          <span class="pc-pop-item-left">
            <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>
            <span>새 보드 만들기</span>
          </span>
        </button>
      `;
      stopBubble(menuPop);
      overlay.appendChild(menuPop);

      const bizPop = document.createElement('div');
      bizPop.id = 'pcViewerBizPopover';
      bizPop.className = 'pc-v-biz-pop-wrap';
      bizPop.innerHTML = `<div id="pcViewerBizCardMount"></div>`;
      stopBubble(bizPop);
      overlay.appendChild(bizPop);

      // 4) 하단 열람 모드 캡슐 (#pcViewerBottomViewCapsule — [▶ 설명 듣기] + [✏️ 필기 · 답장] 딱 2개!)
      const viewCapsule = document.createElement('div');
      viewCapsule.id = 'pcViewerBottomViewCapsule';
      viewCapsule.className = 'pc-v-island pc-v-bottom-view-capsule pc-v-chrome-el';
      viewCapsule.innerHTML = `
        <button type="button" id="btnPcVBottomListen" class="pc-v-bottom-listen-btn" style="display:none;" title="음성 설명 재생">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          <span id="lblPcVBottomListen">설명 듣기</span>
        </button>
        <button type="button" id="btnPcVEnterReply" class="pc-v-enter-reply-btn" title="이 보드 위에 펜이나 음성으로 내용을 덧붙입니다">
          <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
          <span>필기 · 답장</span>
        </button>
      `;
      stopBubble(viewCapsule);
      overlay.appendChild(viewCapsule);

      // 5) 하단 정식 필기바 (#pcViewerBottomInkBar)
      // - PC·패드·액타(> 600px): 본 프로그램 #inkFloatingToolbar 100% 동일 풀세트
      // - 스마트폰(<= 600px): 손가락 전용 1줄 6버튼 ([↖ 이동] [✒️ 펜▾] [🖍️ 형광펜] [🧼 지우개] | [● 색상] | [↩ 취소])
      const bottomBar = document.createElement('div');
      bottomBar.id = 'pcViewerBottomInkBar';
      bottomBar.className = 'pc-v-island pc-v-bottom-inkbar pc-v-chrome-el';
      bottomBar.style.display = 'none';
      bottomBar.innerHTML = `
        <button type="button" class="pc-v-tool-btn" data-pc-v-tool="pan" title="선택 / 화면 이동">
          <svg width="18.2" height="18.2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 3.6c0-.8.9-1.1 1.5-.6l11.6 10.6c.6.6.3 1.6-.6 1.7l-6.7.5-4.3 4.2c-.6.6-1.5.2-1.5-.6V3.6z"/></svg>
        </button>
        <button type="button" id="btnPcVToolPen" class="pc-v-tool-btn active" data-pc-v-tool="pen" title="펜 (재클릭 시 굵기 · 점선)">
          <svg class="pc-v-pen-svg-solid" width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.78" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
          <svg class="pc-v-pen-svg-dashed" width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round" style="display:none;"><path d="M18 2.5a2.5 2.5 0 1 1 3.5 3.5L10.5 17 6 18l1-4.5Z"/><path d="m16 4.5 3.5 3.5"/><line x1="2.5" y1="21.5" x2="6" y2="21.5" stroke-width="2.2"/><line x1="10.2" y1="21.5" x2="13.8" y2="21.5" stroke-width="2.2"/><line x1="18" y1="21.5" x2="21.5" y2="21.5" stroke-width="2.2"/></svg>
          <span class="pc-v-sub-caret" aria-hidden="true"></span>
        </button>
        <button type="button" id="btnPcVToolShape" class="pc-v-tool-btn pc-v-desktop-tool" data-pc-v-tool="shape" title="도형 (직선 · 호 · 사각형 · 원 · 삼각형)">
          <span id="pcVShapeIconSlot" style="display:inline-flex;align-items:center;justify-content:center;">
            <svg width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 18.5 13.5 5.5 13.5"/><rect x="3.5" y="15" width="7.5" height="6.5" rx="1.2"/><circle cx="17" cy="18.2" r="3.4"/></svg>
          </span>
          <span class="pc-v-sub-caret" aria-hidden="true"></span>
        </button>
        <button type="button" class="pc-v-tool-btn" data-pc-v-tool="hl" title="형광펜">
          <svg width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.78" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h3l6-6"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn" data-pc-v-tool="eraser" title="지우개 (이전 필기는 보호되고 내 새 필기만 삭제)">
          <svg width="17.5" height="17.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21Z"/><path d="m8.5 8.5 7 7" fill="currentColor" opacity="0.22"/><path d="m8.5 8.5 7 7"/><path d="M13 21h8"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn pc-v-desktop-tool" data-pc-v-tool="laser" style="color:#ef4444;" title="레이저 포인터">
          <svg width="16.8" height="16.8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5" fill="currentColor"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="2.5 2.5"/><line x1="12" y1="1.5" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22.5"/><line x1="1.5" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22.5" y2="12"/></svg>
        </button>

        <div class="pc-v-sep pc-v-mobile-only-tool"></div>
        <button type="button" id="btnPcVMobileColor" class="pc-v-tool-btn pc-v-mobile-only-tool" title="펜 색상 변경">
          <span id="pcVMobileCurColorDot" class="pc-v-mobile-cur-color" style="background:#2563eb;"></span>
        </button>

        <div class="pc-v-sep"></div>

        <button type="button" id="btnPcVUndo" class="pc-v-tool-btn" title="실행 취소 (Ctrl+Z)" disabled>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
        </button>
        <button type="button" id="btnPcVRedo" class="pc-v-tool-btn pc-v-desktop-tool" title="다시 실행 (Ctrl+Y)" disabled>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
        </button>
        <button type="button" id="btnPcVClearDraft" class="pc-v-tool-btn pc-v-desktop-tool" title="내 새 필기만 비우기 (기존 기록 보호)">
          <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.78" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        </button>

        <div class="pc-v-sep pc-v-desktop-tool"></div>

        <button type="button" class="pc-v-color-dot pc-v-desktop-tool" data-pc-v-color="#1e293b" style="background:#1e293b;" title="검정"></button>
        <button type="button" class="pc-v-color-dot pc-v-desktop-tool" data-pc-v-color="#2563eb" style="background:#2563eb;" title="파랑"></button>
        <button type="button" class="pc-v-color-dot pc-v-desktop-tool" data-pc-v-color="#dc2626" style="background:#dc2626;" title="빨강"></button>
        <button type="button" class="pc-v-color-dot pc-v-desktop-tool" data-pc-v-color="#059669" style="background:#059669;" title="초록"></button>
        <button type="button" class="pc-v-color-dot pc-v-desktop-tool" data-pc-v-color="#7c3aed" style="background:#7c3aed;" title="보라"></button>

        <div class="pc-v-sep pc-v-desktop-tool"></div>

        <button type="button" id="btnPcVZoomOutBar" class="pc-v-tool-btn pc-v-desktop-tool" title="축소 (−)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <button type="button" id="btnPcVZoomResetBar" class="pc-v-zoom-pct-btn pc-v-desktop-tool" title="100% 화면 맞춤">100%</button>
        <button type="button" id="btnPcVZoomInBar" class="pc-v-tool-btn pc-v-desktop-tool" title="확대 (+)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>

        <div class="pc-v-sep pc-v-desktop-tool"></div>

        <button type="button" id="btnPcVToMiniPill" class="pc-v-tool-btn pc-v-desktop-tool" title="자유배치 미니 리모컨으로 전환">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="4"/><rect x="8" y="5.5" width="8" height="3.5" rx="1.5" fill="currentColor"/><circle cx="9.8" cy="13" r="1.2" fill="currentColor"/><circle cx="14.2" cy="13" r="1.2" fill="currentColor"/><circle cx="9.8" cy="17" r="1.2" fill="currentColor"/><circle cx="14.2" cy="17" r="1.2" fill="currentColor"/></svg>
        </button>
      `;
      stopBubble(bottomBar);
      overlay.appendChild(bottomBar);

      // 보조 팝오버 3종: 펜 굵기·점선 / 순수 SVG 5종 도형 / 스마트폰 5색 팔레트
      const penSub = document.createElement('div');
      penSub.id = 'pcViewerPenSubPop';
      penSub.className = 'pc-v-island pc-v-sub-pop';
      penSub.innerHTML = `
        <button type="button" class="pc-pill-chip" data-v-width="0.0032">얇게</button>
        <button type="button" class="pc-pill-chip active" data-v-width="0.0052">보통</button>
        <button type="button" class="pc-pill-chip" data-v-width="0.0088">굵게</button>
        <div class="pc-v-sep"></div>
        <button type="button" id="btnPcVPenDashed" class="pc-pill-chip">점선</button>
      `;
      stopBubble(penSub);
      overlay.appendChild(penSub);

      const shapeSub = document.createElement('div');
      shapeSub.id = 'pcViewerShapeSubPop';
      shapeSub.className = 'pc-v-island pc-v-sub-pop pc-v-shape-svg-pop';
      shapeSub.innerHTML = `
        <button type="button" class="pc-v-tool-btn" data-v-shape="line" title="직선">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="20" x2="20" y2="4"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn" data-v-shape="arc" title="호 · 반원">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round"><path d="M3.5 17.5 A 9 9 0 0 1 20.5 17.5"/><circle cx="12" cy="8.5" r="2" fill="currentColor" stroke="none"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn active" data-v-shape="rect" title="사각형">
          <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1.8"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn" data-v-shape="circle" title="원">
          <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>
        </button>
        <button type="button" class="pc-v-tool-btn" data-v-shape="triangle" title="삼각형">
          <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 4 21 19.5 3 19.5"/></svg>
        </button>
      `;
      stopBubble(shapeSub);
      overlay.appendChild(shapeSub);

      const mobColorPop = document.createElement('div');
      mobColorPop.id = 'pcViewerMobileColorPop';
      mobColorPop.className = 'pc-v-island pc-v-sub-pop pc-v-mob-color-pop';
      mobColorPop.innerHTML = `
        <button type="button" class="pc-v-color-dot" data-pc-v-color="#1e293b" style="background:#1e293b;" title="검정"></button>
        <button type="button" class="pc-v-color-dot" data-pc-v-color="#2563eb" style="background:#2563eb;" title="파랑"></button>
        <button type="button" class="pc-v-color-dot" data-pc-v-color="#dc2626" style="background:#dc2626;" title="빨강"></button>
        <button type="button" class="pc-v-color-dot" data-pc-v-color="#059669" style="background:#059669;" title="초록"></button>
        <button type="button" class="pc-v-color-dot" data-pc-v-color="#7c3aed" style="background:#7c3aed;" title="보라"></button>
      `;
      stopBubble(mobColorPop);
      overlay.appendChild(mobColorPop);

      // 6) 본 프로그램 원래 버전 96px 미니 리모컨 (#pcViewerMiniPillRemote — 순수 SVG 격자 + 5칸 원형 점 모듈 스위치!)
      const miniPill = document.createElement('div');
      miniPill.id = 'pcViewerMiniPillRemote';
      miniPill.className = 'pc-v-island pc-v-mini-pill pc-v-chrome-el';
      miniPill.innerHTML = `
        <div class="pc-v-pill-head">
          <button type="button" id="btnPcVPillToBar" class="pc-v-pill-top-icon-btn" title="하단 기본 필기바로 전환">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="13" width="20" height="8" rx="2.5"/><line x1="6.5" y1="17" x2="6.51" y2="17"/><line x1="12" y1="17" x2="12.01" y2="17"/><line x1="17.5" y1="17" x2="17.51" y2="17"/><path d="M12 3v6"/><path d="m9 6 3 3 3-3"/></svg>
          </button>
          <div id="pcVPillDragHandle" class="pc-v-pill-drag-zone" title="드래그하여 원하는 위치로 이동">
            <span class="pc-v-pill-grip"></span>
          </div>
          <span style="width:16px;"></span>
        </div>

        <div class="pc-v-pill-grid2">
          <button type="button" class="pc-v-pill-btn" data-pc-v-tool="pan" title="선택 / 이동">
            <svg width="17.5" height="17.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 3.6c0-.8.9-1.1 1.5-.6l11.6 10.6c.6.6.3 1.6-.6 1.7l-6.7.5-4.3 4.2c-.6.6-1.5.2-1.5-.6V3.6z"/></svg>
          </button>
          <button type="button" id="btnPcVPillPen" class="pc-v-pill-btn active" data-pc-v-tool="pen" title="펜 (재클릭 시 실선 ⇄ 점선)">
            <svg class="pc-v-pen-svg-solid" width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
            <svg class="pc-v-pen-svg-dashed" width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" style="display:none;"><path d="M18 2.5a2.5 2.5 0 1 1 3.5 3.5L10.5 17 6 18l1-4.5Z"/><path d="m16 4.5 3.5 3.5"/><line x1="2.5" y1="21.5" x2="6" y2="21.5" stroke-width="2.35"/><line x1="10.2" y1="21.5" x2="13.8" y2="21.5" stroke-width="2.35"/><line x1="18" y1="21.5" x2="21.5" y2="21.5" stroke-width="2.35"/></svg>
          </button>
        </div>

        <div class="pc-v-pill-modbar5">
          <button type="button" data-pc-pill-mod="tools" class="pc-v-pill-modchip active" title="도구함 켜기/접기"><span class="pc-v-pill-moddot"></span></button>
          <button type="button" data-pc-pill-mod="shapes" class="pc-v-pill-modchip" title="도형 5종 켜기/접기"><span class="pc-v-pill-moddot"></span></button>
          <button type="button" data-pc-pill-mod="zoom" class="pc-v-pill-modchip active" title="줌 컨트롤 켜기/접기"><span class="pc-v-pill-moddot"></span></button>
          <button type="button" data-pc-pill-mod="color" class="pc-v-pill-modchip active" title="색상 팔레트 켜기/접기"><span class="pc-v-pill-moddot"></span></button>
          <button type="button" data-pc-pill-mod="extra" class="pc-v-pill-modchip" title="필기 비우기 켜기/접기"><span class="pc-v-pill-moddot"></span></button>
        </div>

        <div id="pcVPillSec_tools" class="pc-v-pill-sec" style="display:flex;">
          <div class="pc-v-pill-sep"></div>
          <div class="pc-v-pill-grid2">
            <button type="button" class="pc-v-pill-btn" data-pc-v-tool="eraser" title="지우개">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21Z"/><path d="m8.5 8.5 7 7" fill="currentColor" opacity="0.22"/><path d="m8.5 8.5 7 7"/><path d="M13 21h8"/></svg>
            </button>
            <button type="button" class="pc-v-pill-btn" data-pc-v-tool="hl" title="형광펜">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h3l6-6"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>
            </button>
            <button type="button" class="pc-v-pill-btn" data-pc-v-tool="laser" style="color:#ef4444;" title="레이저 포인터">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5" fill="currentColor"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="2.5 2.5"/><line x1="12" y1="1.5" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22.5"/><line x1="1.5" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22.5" y2="12"/></svg>
            </button>
            <button type="button" id="btnPcVPillUndo" class="pc-v-pill-btn" title="실행 취소" disabled>
              <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
            </button>
          </div>
        </div>

        <div id="pcVPillSec_shapes" class="pc-v-pill-sec" style="display:none;">
          <div class="pc-v-pill-sep"></div>
          <div class="pc-v-pill-grid2">
            <button type="button" class="pc-v-pill-btn" data-v-shape="line" title="직선">
              <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="20" x2="20" y2="4"/></svg>
            </button>
            <button type="button" class="pc-v-pill-btn" data-v-shape="arc" title="호 · 반원">
              <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round"><path d="M3.5 17.5 A 9 9 0 0 1 20.5 17.5"/><circle cx="12" cy="8.5" r="2" fill="currentColor" stroke="none"/></svg>
            </button>
          </div>
          <div class="pc-v-pill-grid3">
            <button type="button" class="pc-v-pill-btn" data-v-shape="rect" title="사각형">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1.8"/></svg>
            </button>
            <button type="button" class="pc-v-pill-btn" data-v-shape="circle" title="원">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>
            </button>
            <button type="button" class="pc-v-pill-btn" data-v-shape="triangle" title="삼각형">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 4 21 19.5 3 19.5"/></svg>
            </button>
          </div>
        </div>

        <div id="pcVPillSec_zoom" class="pc-v-pill-sec" style="display:flex;">
          <div class="pc-v-pill-sep"></div>
          <div class="pc-v-pill-grid3">
            <button type="button" id="btnPcVZoomOutPill" class="pc-v-pill-btn" style="height:25px;" title="축소">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
            <button type="button" id="btnPcVZoomResetPill" class="pc-v-pill-btn" style="height:25px;font-size:9.5px;font-weight:800;" title="100% 맞춤">100%</button>
            <button type="button" id="btnPcVZoomInPill" class="pc-v-pill-btn" style="height:25px;" title="확대">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>

        <div id="pcVPillSec_color" class="pc-v-pill-sec" style="display:flex;">
          <div class="pc-v-pill-sep"></div>
          <div class="pc-v-pill-colors">
            <button type="button" class="pc-v-pill-color-dot" data-pc-v-color="#1e293b" style="background:#1e293b;"></button>
            <button type="button" class="pc-v-pill-color-dot" data-pc-v-color="#2563eb" style="background:#2563eb;"></button>
            <button type="button" class="pc-v-pill-color-dot" data-pc-v-color="#dc2626" style="background:#dc2626;"></button>
            <button type="button" class="pc-v-pill-color-dot" data-pc-v-color="#059669" style="background:#059669;"></button>
            <button type="button" class="pc-v-pill-color-dot" data-pc-v-color="#7c3aed" style="background:#7c3aed;"></button>
          </div>
        </div>

        <div id="pcVPillSec_extra" class="pc-v-pill-sec" style="display:none;">
          <div class="pc-v-pill-sep"></div>
          <div class="pc-v-pill-grid1">
            <button type="button" id="btnPcVPillClearDraft" class="pc-v-pill-btn pc-v-pill-trash-btn" title="내 새 필기 비우기">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
      `;
      stopBubble(miniPill);
      overlay.appendChild(miniPill);

      // 7) 잠긴 보드 하단 미니 줌 독 & 열람 모드 우하단 스마트 줌 복귀 알약
      const lockedZoom = document.createElement('div');
      lockedZoom.id = 'pcViewerLockedZoomDock';
      lockedZoom.className = 'pc-v-island pc-v-locked-zoom-dock pc-v-chrome-el';
      lockedZoom.innerHTML = `
        <button type="button" id="btnPcVZoomOutLocked" class="pc-v-tool-btn" title="축소">−</button>
        <button type="button" id="btnPcVZoomResetLocked" class="pc-v-zoom-pct-btn" title="100% 화면 맞춤">100%</button>
        <button type="button" id="btnPcVZoomInLocked" class="pc-v-tool-btn" title="확대">+</button>
      `;
      stopBubble(lockedZoom);
      overlay.appendChild(lockedZoom);

      const flZoomReset = document.createElement('button');
      flZoomReset.type = 'button';
      flZoomReset.id = 'btnPcVFloatingZoomReset';
      flZoomReset.className = 'pc-v-island pc-v-floating-zoom-reset pc-v-chrome-el';
      flZoomReset.title = '100% 화면 맞춤으로 복귀';
      flZoomReset.innerHTML = `<span id="lblPcVFloatingZoomPct">100%</span><span style="color:#94a3b8;">↺</span>`;
      stopBubble(flZoomReset);
      overlay.appendChild(flZoomReset);

      // 8) 액션 토스트
      if (!document.getElementById('pcViewerActionToast')) {
        const toastEl = document.createElement('div');
        toastEl.id = 'pcViewerActionToast';
        toastEl.className = 'pc-viewer-action-toast';
        stopBubble(toastEl);
        overlay.appendChild(toastEl);
      }

      // === 이벤트 바인딩 ===
      document.getElementById('btnPcViewerMenu').onclick = (e) => this._togglePenchatViewerFloatingPopover('pcViewerMenuPopover', e.currentTarget);
      document.getElementById('btnPcViewerBizChip').onclick = (e) => this._togglePenchatViewerFloatingPopover('pcViewerBizPopover', e.currentTarget);

      document.getElementById('btnPcVMenuExportPdf').onclick = () => {
        this._closePenchatViewerPopovers();
        this.exportPenchatViewerMergedPdf();
      };
      document.getElementById('btnPcVMenuCopyLink').onclick = async () => {
        this._closePenchatViewerPopovers();
        const sid = this._resolvePenchatViewerBoardShortId(this._viewerPkg);
        const isLocalHost = typeof window !== 'undefined' && window.location && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const url = sid
          ? (isLocalHost ? `${window.location.origin}${window.location.pathname}?s=${sid}` : `${this.getPublicShareBaseUrl()}?s=${sid}`)
          : window.location.href;
        if (typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(url).catch(() => false);
        }
        this._showPenchatViewerActionToast({ text: '🔗 보드 링크가 복사되었습니다' });
      };
      document.getElementById('btnPcVMenuLock').onclick = () => {
        this._closePenchatViewerPopovers();
        this.togglePenchatViewerOwnerBoardLock();
      };
      document.getElementById('btnPcVMenuBackEdit').onclick = () => {
        this._closePenchatViewerPopovers();
        this.exitSmartNoteViewerToEditMode();
      };
      document.getElementById('btnPcVMenuNewBoard').onclick = async () => {
        this._closePenchatViewerPopovers();
        if (typeof window !== 'undefined' && window.location && /[?&]s=/.test(window.location.search || '')) {
          window.location.href = window.location.pathname || './';
          return;
        }
        await this.exitSmartNoteViewerToEditMode();
        this.requestPenchatNewBoardReset();
      };

      const toggleThumbs = () => {
        this._closePenchatViewerPopovers();
        const isOpen = overlay.classList.contains('pc-viewer-thumbs-open');
        this._pcViewerManualThumbPref = !isOpen;
        this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
      };
      document.getElementById('btnPcVThumbToggle').onclick = toggleThumbs;
      document.getElementById('btnPcVReplyThumbToggle').onclick = toggleThumbs;

      document.getElementById('btnPcVBottomListen').onclick = () => {
        this._closePenchatViewerPopovers();
        const info = this._pcLatestViewerAudioInfo || this._getPenchatViewerLatestAudioInfo(this._viewerPkg, this._viewerSlideIdx || 0);
        if (info && info.hasAudio) {
          this.playPenchatViewerBoardClip(info.clipSeq || 1, null, null);
        }
      };
      document.getElementById('btnPcVEnterReply').onclick = () => this.enterPenchatViewerReplyMode();
      document.getElementById('btnPcVCancelReply').onclick = () => this.cancelPenchatViewerReplyMode();

      document.getElementById('btnPcVRecStart').onclick = () => this.startOrResumePenchatViewerRecording();
      document.getElementById('btnPcVRecPause').onclick = () => this.togglePenchatViewerReplyMic();
      document.getElementById('btnPcVRecFinishReady').onclick = () => this.finishPenchatViewerReplyRecordingToReady();
      document.getElementById('btnPcVRecPreviewPlay').onclick = () => this.previewPenchatViewerReplyAudio();
      document.getElementById('btnPcVRecClearReset').onclick = () => this.clearPenchatViewerReplyRecordedAudio();
      document.getElementById('btnPcVOpenUpdate').onclick = () => this.handlePenchatViewerUpdateBtnClick();
      document.getElementById('btnPcVLockedPdf').onclick = () => this.exportPenchatViewerMergedPdf();
      document.getElementById('btnPcVClosePreview').onclick = () => this.exitSmartNoteViewerToEditMode();
      document.getElementById('btnPcVFullscreen').onclick = () => {
        this._closePenchatViewerPopovers();
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        if (isFs) {
          const exit = document.exitFullscreen || document.webkitExitFullscreen;
          if (typeof exit === 'function') { try { exit.call(document); } catch (_) { } }
        } else {
          const docEl = document.documentElement;
          const req = docEl && (docEl.requestFullscreen || docEl.webkitRequestFullscreen);
          if (typeof req === 'function') { try { req.call(docEl); } catch (_) { } }
        }
      };

      // 필기바 & 미니 리모컨 도구·색상·모듈 스위치·줌·Undo/Redo 바인딩
      overlay.querySelectorAll('[data-pc-v-tool]').forEach((btn) => {
        btn.onclick = (e) => {
          const tool = btn.getAttribute('data-pc-v-tool');
          if (tool === 'pen' && this._pcReplyState && this._pcReplyState.tool === 'pen') {
            if (btn.id === 'btnPcVToolPen') {
              this._togglePenchatViewerFloatingPopover('pcViewerPenSubPop', e.currentTarget);
              return;
            }
            if (btn.id === 'btnPcVPillPen') {
              this._pcReplyState.dashed = !this._pcReplyState.dashed;
              this._syncPenchatReplyToolbarUI();
              return;
            }
          }
          if (tool === 'shape' && btn.id === 'btnPcVToolShape') {
            this.setPenchatViewerReplyTool('shape');
            this._togglePenchatViewerFloatingPopover('pcViewerShapeSubPop', e.currentTarget);
            return;
          }
          this._closePenchatViewerPopovers();
          this.setPenchatViewerReplyTool(tool);
        };
      });

      document.getElementById('btnPcVMobileColor').onclick = (e) => {
        this._togglePenchatViewerFloatingPopover('pcViewerMobileColorPop', e.currentTarget);
      };

      miniPill.querySelectorAll('[data-pc-pill-mod]').forEach((chip) => {
        chip.onclick = () => {
          const modKey = chip.getAttribute('data-pc-pill-mod');
          if (modKey) this.togglePenchatViewerPillModule(modKey);
        };
      });

      penSub.querySelectorAll('[data-v-width]').forEach((chip) => {
        chip.onclick = () => {
          if (!this._pcReplyState) return;
          this._pcReplyState.widthNorm = parseFloat(chip.getAttribute('data-v-width')) || 0.0052;
          this._closePenchatViewerPopovers();
          this._syncPenchatReplyToolbarUI();
        };
      });
      document.getElementById('btnPcVPenDashed').onclick = () => {
        if (!this._pcReplyState) return;
        this._pcReplyState.dashed = !this._pcReplyState.dashed;
        this._syncPenchatReplyToolbarUI();
      };
      overlay.querySelectorAll('[data-v-shape]').forEach((chip) => {
        chip.onclick = () => {
          if (!this._pcReplyState) return;
          this._pcReplyState.shapeKind = chip.getAttribute('data-v-shape') || 'rect';
          this._pcReplyState.hasPickedShape = true;
          this._closePenchatViewerPopovers();
          this.setPenchatViewerReplyTool('shape');
        };
      });

      overlay.querySelectorAll('[data-pc-v-color]').forEach((dot) => {
        dot.onclick = () => {
          this._closePenchatViewerPopovers();
          this.setPenchatViewerReplyColor(dot.getAttribute('data-pc-v-color') || '#2563eb');
        };
      });

      document.getElementById('btnPcVUndo').onclick = () => this.undoPenchatViewerReplyStroke();
      document.getElementById('btnPcVPillUndo').onclick = () => this.undoPenchatViewerReplyStroke();
      document.getElementById('btnPcVRedo').onclick = () => this.redoPenchatViewerReplyStroke();
      document.getElementById('btnPcVClearDraft').onclick = () => this.clearPenchatViewerDraftOnCurrentSlide();
      document.getElementById('btnPcVPillClearDraft').onclick = () => this.clearPenchatViewerDraftOnCurrentSlide();

      const stepViewerZoom = (delta) => {
        const curZ = Number(this._viewerZoom) || 1.0;
        const minZ = this._viewerMinZoom || 0.6;
        const maxZ = this._viewerMaxZoom || 3.5;
        this.setSmartViewerZoom(Math.max(minZ, Math.min(maxZ, Math.round((curZ + delta) * 100) / 100)));
      };
      const resetViewerZoom = () => {
        if (typeof this.fitSmartViewerStageToScreen === 'function') {
          this.fitSmartViewerStageToScreen(false);
        } else {
          this.setSmartViewerZoom(1.0);
        }
        this._syncPenchatViewerZoomLabels();
      };
      ['btnPcVZoomOutBar', 'btnPcVZoomOutPill', 'btnPcVZoomOutLocked'].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.onclick = () => stepViewerZoom(-0.2);
      });
      ['btnPcVZoomInBar', 'btnPcVZoomInPill', 'btnPcVZoomInLocked'].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.onclick = () => stepViewerZoom(0.2);
      });
      ['btnPcVZoomResetBar', 'btnPcVZoomResetPill', 'btnPcVZoomResetLocked', 'btnPcVFloatingZoomReset'].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.onclick = resetViewerZoom;
      });

      document.getElementById('btnPcVToMiniPill').onclick = () => this.setPenchatViewerInkUiMode('pill');
      document.getElementById('btnPcVPillToBar').onclick = () => this.setPenchatViewerInkUiMode('bar');

      // 미니 리모컨 자유 드래그 이동
      const pillDragHandle = document.getElementById('pcVPillDragHandle');
      let pDrag = null;
      pillDragHandle.addEventListener('pointerdown', (e) => {
        const r = miniPill.getBoundingClientRect();
        pDrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, left: r.left, top: r.top };
        try { pillDragHandle.setPointerCapture(e.pointerId); } catch (_) { }
      });
      pillDragHandle.addEventListener('pointermove', (e) => {
        if (!pDrag || e.pointerId !== pDrag.id) return;
        const vw = window.innerWidth || 1024;
        const vh = window.innerHeight || 768;
        const nl = Math.max(8, Math.min(vw - 104, Math.round(pDrag.left + (e.clientX - pDrag.sx))));
        const nt = Math.max(8, Math.min(vh - (miniPill.offsetHeight || 220) - 8, Math.round(pDrag.top + (e.clientY - pDrag.sy))));
        miniPill.style.right = 'auto';
        miniPill.style.left = `${nl}px`;
        miniPill.style.top = `${nt}px`;
      });
      const endPillDrag = () => { pDrag = null; };
      pillDragHandle.addEventListener('pointerup', endPillDrag);
      pillDragHandle.addEventListener('pointercancel', endPillDrag);

      // 화면 크기 전환 시 기기별 필기바(PC·패드 ⇄ 스마트폰 1줄 6버튼) 즉시 동기화
      if (typeof window !== 'undefined' && !this._pcViewerResizeChromeBound) {
        this._pcViewerResizeChromeBound = true;
        window.addEventListener('resize', () => {
          if (overlay && overlay.style.display !== 'none' && this._viewerPkg) {
            this._syncPenchatViewerDietChrome(this._viewerPkg, this._viewerSlideIdx || 0);
          }
        });
      }

      // 단축키 지원 (Ctrl+Z 실행취소 · Ctrl+Y 다시실행 · ESC 팝오버 닫기)
      if (typeof window !== 'undefined' && !this._pcReplyKeydownBound) {
        this._pcReplyKeydownBound = true;
        window.addEventListener('keydown', (e) => {
          if (!overlay || overlay.style.display === 'none') return;
          if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
          if (e.key === 'Escape') {
            if (overlay.querySelector('.pc-v-floating-pop.show, .pc-v-biz-pop-wrap.show, .pc-v-sub-pop.show')) {
              e.preventDefault();
              e.stopImmediatePropagation();
              this._closePenchatViewerPopovers();
              return;
            }
          }
          if (!this._pcReplyState || this._pcReplyState.uiMode !== 'reply') return;
          if ((e.ctrlKey || e.metaKey) && !e.shiftKey && String(e.key || '').toLowerCase() === 'z') {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.undoPenchatViewerReplyStroke();
          } else if ((e.ctrlKey || e.metaKey) && (String(e.key || '').toLowerCase() === 'y' || (e.shiftKey && String(e.key || '').toLowerCase() === 'z'))) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.redoPenchatViewerReplyStroke();
          }
        }, true);
      }

      const btnBottomBack = document.getElementById('btnAudioBackToViewer');
      if (btnBottomBack) {
        const spanEl = btnBottomBack.querySelector('span');
        if (spanEl) spanEl.textContent = '필기 전체보기';
        btnBottomBack.title = '재생을 멈추고 전체 필기 화면으로 돌아가기';
      }
    }

    // =========================================================================
    // 4. 정적 필기 노트 원클릭 공유 · PDF 직결 내보내기 · 클라우드/기기 저장 · 내 명함/한도 동기화
    // =========================================================================
    _getPenchatShareExpiryText(shortBadge = false) {
      const isLoggedIn = Boolean(this.cloudUser && this.cloudUser.uid);
      const tier = isLoggedIn && typeof this.getUserSubscriptionTier === 'function'
        ? this.getUserSubscriptionTier()
        : 'free';
      const quota = typeof this.getCurrentTierQuota === 'function' ? this.getCurrentTierQuota() : null;
      if (tier === 'pro' || tier === 'premium') {
        const days = (quota && Number(quota.shareExpiryDays) > 0)
          ? Number(quota.shareExpiryDays)
          : (typeof this.getProSelectedShareExpiryDays === 'function' ? this.getProSelectedShareExpiryDays() : 7);
        return shortBadge ? `${days}일 후 만료` : `${days}일 후 자동 만료`;
      }
      const freeDays = (quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : 3;
      return shortBadge ? `${freeDays}일 후 만료` : `${freeDays}일 후 자동 만료`;
    }

    async copyStaticPenchatNoteLink(options = null) {
      const opts = (options && typeof options === 'object') ? options : {};
      const fromFinishHub = Boolean(opts.fromFinishHub);
      this._closeAllPenchatPopovers();
      const preUsage = typeof this.getShareDailyUsageStatus === 'function'
        ? this.getShareDailyUsageStatus()
        : null;
      if (preUsage && preUsage.dailyLimit > 0 && preUsage.remainingCount <= 0) {
        if (typeof this._handleShareDailyLimitExceeded === 'function') {
          this._handleShareDailyLimitExceeded(preUsage.isGuest);
        }
        return false;
      }
      const shortId = 's' + this._generateSecureRandomAlphaNum(12);
      const shareUrl = `${this.getPublicShareBaseUrl()}?s=${shortId}`;
      let copied = false;
      if (typeof this._copyTextToClipboardReliable === 'function') {
        copied = await this._copyTextToClipboardReliable(shareUrl).catch(() => false);
      }

      if (fromFinishHub && this._pcFinishHubState) {
        this._pcFinishHubState.isIssuingLink = true;
        this._renderPenchatFinishHubBody();
      } else {
        this.showPenchatInstantLinkBanner({
          mode: 'uploading',
          url: shareUrl,
          title: copied ? '링크 복사 완료 · 필기 노트를 업로드 중입니다...' : '필기 노트를 업로드 중입니다...',
          subMeta: shareUrl.replace(/^https?:\/\//i, ''),
          resetSession: true,
          hasAudio: false
        });
      }

      let uploadedId = '';
      try {
        uploadedId = await this.createCloudSharePackage('all', {
          includeProblem: true,
          includeGraph: true,
          includeInk: true,
          includeAudio: false
        }, { preIssuedShortId: shortId });
      } finally {
        if (this._pcFinishHubState) {
          this._pcFinishHubState.isIssuingLink = false;
        }
      }

      if (uploadedId) {
        this._recordLastPenchatBoardShareMeta(uploadedId);
        const finalUrl = `${this.getPublicShareBaseUrl()}?s=${uploadedId}`;
        if (uploadedId !== shortId && typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(finalUrl).catch(() => false);
        }
        const autoRes = await this._autoSaveCurrentPenchatBoardToVault({
          shortId: uploadedId,
          hasAudio: false,
          mode: 'static'
        }).catch(() => ({ savedCloud: false }));
        const savedTxt = (autoRes && autoRes.savedCloud) ? '보관함 자동 저장됨' : '이 기기 보관함에 기록됨';
        const cnt = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
          ? this.lessonPlaylistSlides.length
          : 1;
        const expText = this._getPenchatShareExpiryText(false);
        const keepPostLiveMode = Boolean(fromFinishHub && this._pcFinishHubState && this._pcFinishHubState.mode === 'post_live');
        this.showPenchatInstantLinkBanner({
          mode: keepPostLiveMode ? 'post_live' : 'static',
          url: finalUrl,
          shortId: uploadedId,
          hasAudio: false,
          preserveChecks: true,
          title: keepPostLiveMode
            ? `화면공유 종료 · 링크 복사 및 ${savedTxt}`
            : `링크 복사 완료 · ${savedTxt}`,
          subMeta: `${finalUrl.replace(/^https?:\/\//i, '')} · 전체 ${cnt}페이지${expText ? ' · ' + expText : ''}`
        });
        this.syncPenchatMorePopoverUI();
        return true;
      } else {
        if (fromFinishHub && this._pcFinishHubState) {
          this._renderPenchatFinishHubBody();
        } else {
          this.hidePenchatInstantLinkBanner();
        }
        return false;
      }
    }

    async retryPenchatRecordedShareLink() {
      if (!this._pcFinishHubState || this._pcFinishHubState.isIssuingLink) return false;
      const preUsage = typeof this.getShareDailyUsageStatus === 'function'
        ? this.getShareDailyUsageStatus()
        : null;
      if (preUsage && preUsage.dailyLimit > 0 && preUsage.remainingCount <= 0) {
        if (typeof this._handleShareDailyLimitExceeded === 'function') {
          this._handleShareDailyLimitExceeded(preUsage.isGuest);
        }
        return false;
      }
      const shortId = 's' + this._generateSecureRandomAlphaNum(12);
      const shareUrl = `${this.getPublicShareBaseUrl()}?s=${shortId}`;
      if (typeof this._copyTextToClipboardReliable === 'function') {
        await this._copyTextToClipboardReliable(shareUrl).catch(() => false);
      }
      this._pcFinishHubState.isIssuingLink = true;
      this._renderPenchatFinishHubBody();

      let uploadedId = '';
      try {
        uploadedId = await this._withDetachedOneTakeSharedAudio(() =>
          this.createCloudSharePackage('all', null, { preIssuedShortId: shortId })
        );
      } finally {
        if (this._pcFinishHubState) {
          this._pcFinishHubState.isIssuingLink = false;
        }
      }

      if (uploadedId) {
        this._recordLastPenchatBoardShareMeta(uploadedId);
        const finalUrl = `${this.getPublicShareBaseUrl()}?s=${uploadedId}`;
        if (uploadedId !== shortId && typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(finalUrl).catch(() => false);
        }
        const autoRes = await this._autoSaveCurrentPenchatBoardToVault({
          shortId: uploadedId,
          hasAudio: true,
          mode: 'recorded'
        }).catch(() => ({ savedCloud: false }));
        const savedTxt = (autoRes && autoRes.savedCloud) ? '보관함 자동 저장됨' : '이 기기 보관함에 기록됨';
        const pageCnt = Array.isArray(this.lessonPlaylistSlides) ? Math.max(1, this.lessonPlaylistSlides.length) : 1;
        const durSec = Math.max(1, Math.round(((this.audioSyncData && this.audioSyncData.durationMs) || 1000) / 1000));
        const expText = this._getPenchatShareExpiryText(false);
        this.showPenchatInstantLinkBanner({
          mode: 'recorded',
          url: finalUrl,
          shortId: uploadedId,
          hasAudio: true,
          preserveChecks: true,
          title: `녹화 완료 · 링크 복사 및 ${savedTxt}`,
          subMeta: `${finalUrl.replace(/^https?:\/\//i, '')} · ${pageCnt}페이지 (${durSec}초)${expText ? ' · ' + expText : ''}`
        });
        this.syncPenchatMorePopoverUI();
        return true;
      }
      this._renderPenchatFinishHubBody();
      return false;
    }

    async stopLiveBoardBroadcast(options = null) {
      const wasBroadcasting = Boolean(this.isLiveBroadcasting);
      const res = _origStopLiveBoardBroadcast
        ? await _origStopLiveBoardBroadcast.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode && wasBroadcasting) {
        this.syncPenchatTopBarState();
        const opts = (options && typeof options === 'object') ? options : {};
        const reason = opts.reason ? String(opts.reason) : '';
        if (!opts.skipFinishHub && reason !== 'logout' && reason !== 'reset') {
          if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
            this.saveCurrentSlideIntoPlaylist();
          }
          const autoRes = await this._autoSaveCurrentPenchatBoardToVault({
            shortId: '',
            hasAudio: false,
            mode: 'post_live'
          }).catch(() => ({ savedCloud: false }));
          const cnt = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
            ? this.lessonPlaylistSlides.length
            : 1;
          this.showPenchatInstantLinkBanner({
            mode: 'post_live',
            url: '',
            shortId: '',
            hasAudio: false,
            resetSession: true,
            title: (autoRes && autoRes.savedCloud)
              ? '화면공유 종료 · 보관함에 자동 저장되었습니다'
              : '화면공유 종료 · 링크 복사 또는 PDF 저장',
            subMeta: `전체 ${cnt}페이지 필기 보드`
          });
        }
      }
      return res;
    }

    async exportPenchatDirectPdf(options = null) {
      const opts = (options && typeof options === 'object') ? options : {};
      if (!opts.fromFinishHub) {
        this._closeAllPenchatPopovers();
      }
      if ((this.isAudioRecording || this._stoppingAudioRecordingPromise) && typeof this.stopAudioRecording === 'function') {
        await (this._stoppingAudioRecordingPromise || this.stopAudioRecording()).catch(() => { });
      }
      if (Array.isArray(this._pendingSlideAudioFinalizers) && this._pendingSlideAudioFinalizers.length > 0) {
        await Promise.all([...this._pendingSlideAudioFinalizers]).catch(() => { });
      }
      if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
        this.saveCurrentSlideIntoPlaylist();
      }
      const totalCnt = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
        ? this.lessonPlaylistSlides.length
        : 1;
      const scope = opts.forceScope
        ? opts.forceScope
        : ((totalCnt > 1 && this._penchatPdfScope === 'current') ? 'current' : 'all');
      let didExportPdf = false;
      if (typeof this.downloadExportImages === 'function') {
        const pdfRes = await this.downloadExportImages(scope, {
          includeProblem: true,
          includeGraph: true,
          includeInk: true,
          includeAudio: true
        });
        didExportPdf = Boolean(pdfRes);
      }
      if (didExportPdf && this._pcFinishHubState) {
        this._pcFinishHubState.donePdf = true;
        this._renderPenchatFinishHubBody();
      }
      return didExportPdf;
    }

    async exportPenchatLocalFile(options = null) {
      const opts = (options && typeof options === 'object') ? options : {};
      if (!opts.fromFinishHub) {
        this._closeAllPenchatPopovers();
      }
      if (this._isExportingShareFile) return false;
      this._isExportingShareFile = true;
      let didSaveLocal = false;
      try {
        if ((this.isAudioRecording || this._stoppingAudioRecordingPromise) && typeof this.stopAudioRecording === 'function') {
          await (this._stoppingAudioRecordingPromise || this.stopAudioRecording()).catch(() => { });
        }
        if (Array.isArray(this._pendingSlideAudioFinalizers) && this._pendingSlideAudioFinalizers.length > 0) {
          await Promise.all([...this._pendingSlideAudioFinalizers]).catch(() => { });
        }
        if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
          this.saveCurrentSlideIntoPlaylist();
        }
        const loadedTitle = (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.title)
          ? String(this._activeLoadedCloudLibraryMeta.title).trim()
          : '';
        const title = loadedTitle || (typeof this._allocateNextLocalAutoDateTimeTitle === 'function'
          ? this._allocateNextLocalAutoDateTimeTitle()
          : (typeof this._buildAutoDateTimeTitle === 'function' ? this._buildAutoDateTimeTitle() : `Penchat_${Date.now()}`));
        const fullFilter = { includeProblem: true, includeGraph: true, includeInk: true, includeAudio: true };

        await this._withDetachedOneTakeSharedAudio(async () => {
          const slides = typeof this._getFilteredSlidesForExport === 'function'
            ? this._getFilteredSlidesForExport(title, 'all', fullFilter)
            : [this.serializeFullSlideState(title)];
          const savedPack = await this.exportGraphlyDeckFile(title, '#노트', slides, fullFilter);
          if (savedPack) {
            didSaveLocal = true;
            if (typeof this._markWorkspaceCleanBaseline === 'function') {
              this._markWorkspaceCleanBaseline();
            }
          }
        });
      } finally {
        this._isExportingShareFile = false;
      }
      if (didSaveLocal && this._pcFinishHubState) {
        this._pcFinishHubState.doneLocal = true;
        this._renderPenchatFinishHubBody();
      }
      return didSaveLocal;
    }

    togglePenchatInlineCloudSave() {
      if (!this.cloudUser || !this.cloudUser.uid) {
        this._closeAllPenchatPopovers();
        if (typeof this.openCloudHubModal === 'function') {
          this.openCloudHubModal();
        } else if (typeof this.promptCloudLoginForLibrary === 'function') {
          this.promptCloudLoginForLibrary('클라우드 저장은 로그인 후 이용할 수 있습니다.');
        }
        return;
      }
      const box = document.getElementById('boxPcInlineCloudSave');
      const cardBox = document.getElementById('boxPcInlineCardPresets');
      if (cardBox) cardBox.classList.remove('show');
      if (!box) return;
      const nextOpen = !box.classList.contains('show');
      box.classList.toggle('show', nextOpen);
      if (nextOpen) {
        const inp = document.getElementById('inpPcInlineCloudTitle');
        if (inp) {
          const loadedTitle = (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.title)
            ? String(this._activeLoadedCloudLibraryMeta.title).trim()
            : '';
          const autoTitle = typeof this._resolveNextAutoCloudDateTimeTitle === 'function'
            ? this._resolveNextAutoCloudDateTimeTitle('')
            : (typeof this._buildAutoDateTimeTitle === 'function' ? this._buildAutoDateTimeTitle() : '설명 노트');
          inp.value = loadedTitle || autoTitle;
          requestAnimationFrame(() => {
            try {
              inp.focus();
              inp.select();
            } catch (_) { }
          });
        }
      }
    }

    async confirmPenchatInlineCloudSave() {
      const inp = document.getElementById('inpPcInlineCloudTitle');
      const title = (inp && inp.value.trim()) ? inp.value.trim() : '';
      this._closeAllPenchatPopovers();
      if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
        this.saveCurrentSlideIntoPlaylist();
      }
      this._cloudExplorerSaveScope = 'all';
      this._pendingExportCloudFilter = null;
      await this._withDetachedOneTakeSharedAudio(async () => {
        if (typeof this.saveCurrentToMyLibrary === 'function') {
          await this.saveCurrentToMyLibrary(title || null);
        }
      });
      this.syncPenchatMorePopoverUI();
    }

    openPenchatCloudVaultWithInlineTitle() {
      const inp = document.getElementById('inpPcInlineCloudTitle');
      const title = (inp && inp.value.trim()) ? inp.value.trim() : '';
      this._closeAllPenchatPopovers();
      this._cloudExplorerSaveScope = 'all';
      this._pendingExportCloudFilter = null;
      if (typeof this.openCloudHubModal === 'function') {
        this.openCloudHubModal({ prefillTitle: title });
      }
    }

    handlePenchatCardRowClick() {
      const isLoggedIn = Boolean(this.cloudUser && this.cloudUser.uid);
      const tier = isLoggedIn && typeof this.getUserSubscriptionTier === 'function'
        ? this.getUserSubscriptionTier()
        : 'free';
      const isPaid = Boolean(isLoggedIn && (tier === 'pro' || tier === 'premium'));
      const cfg = typeof this.getPromoBannerConfig === 'function' ? this.getPromoBannerConfig() : null;
      const validItems = (cfg && typeof this._getValidPromoPresetsWithIndex === 'function')
        ? this._getValidPromoPresetsWithIndex(cfg)
        : [];

      if (!isPaid || validItems.length === 0) {
        this._closeAllPenchatPopovers();
        if (typeof this.openPromoBannerSettingsModal === 'function') {
          this.openPromoBannerSettingsModal();
        }
        return;
      }

      const cloudBox = document.getElementById('boxPcInlineCloudSave');
      if (cloudBox) cloudBox.classList.remove('show');
      const cardBox = document.getElementById('boxPcInlineCardPresets');
      if (!cardBox) return;
      const nextOpen = !cardBox.classList.contains('show');
      if (nextOpen) {
        this._renderPenchatInlineCardPresets(cardBox, cfg, validItems);
      }
      cardBox.classList.toggle('show', nextOpen);
    }

    _renderPenchatInlineCardPresets(cardBox, cfg, validItems) {
      if (!cardBox) return;
      cardBox.innerHTML = '';
      const activeIdx = (cfg && cfg.enabled !== false && typeof cfg.activePresetIndex === 'number')
        ? cfg.activePresetIndex
        : -1;

      const makePresetBtn = (label, dotColor, isSelected, onClick) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pc-inline-preset-item' + (isSelected ? ' active' : '');
        const left = document.createElement('span');
        left.className = 'pc-inline-preset-left';
        const dot = document.createElement('span');
        dot.className = 'pc-card-status-dot' + (dotColor ? '' : ' is-off');
        if (dotColor) dot.style.background = dotColor;
        const txt = document.createElement('span');
        txt.className = 'pc-inline-preset-text';
        txt.textContent = label;
        left.appendChild(dot);
        left.appendChild(txt);
        const chk = document.createElement('span');
        chk.className = 'pc-inline-preset-check';
        chk.textContent = isSelected ? '✓' : '';
        btn.appendChild(left);
        btn.appendChild(chk);
        btn.onclick = (e) => {
          e.stopPropagation();
          onClick();
        };
        return btn;
      };

      cardBox.appendChild(makePresetBtn('표시 안 함 (명함 끄기)', '', activeIdx < 0, () => {
        if (typeof this.selectSharePromoPreset === 'function') {
          this.selectSharePromoPreset(-1);
        }
        cardBox.classList.remove('show');
        this.syncPenchatMorePopoverUI();
      }));

      validItems.forEach(({ preset, index }) => {
        const label = [preset.badgeText, preset.orgText, preset.messageText].filter(Boolean).slice(0, 2).join(' · ') || `명함 ${index + 1}`;
        const dotColor = typeof this._getPromoThemeDotColor === 'function'
          ? this._getPromoThemeDotColor(preset.theme)
          : '#0f172a';
        cardBox.appendChild(makePresetBtn(label, dotColor, activeIdx === index, () => {
          if (typeof this.selectSharePromoPreset === 'function') {
            this.selectSharePromoPreset(index);
          }
          cardBox.classList.remove('show');
          this.syncPenchatMorePopoverUI();
        }));
      });

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'pc-inline-preset-manage';
      editBtn.innerHTML = '<span>명함 추가 · 편집</span><span>›</span>';
      editBtn.onclick = (e) => {
        e.stopPropagation();
        this._closeAllPenchatPopovers();
        if (typeof this.openPromoBannerSettingsModal === 'function') {
          this.openPromoBannerSettingsModal();
        }
      };
      cardBox.appendChild(editBtn);
    }

    syncShareModalPromoBannerUI() {
      const res = _origSyncSharePromoUI ? _origSyncSharePromoUI.apply(this, arguments) : undefined;
      if (this._isPenchatMode) {
        this.syncPenchatMorePopoverUI();
      }
      return res;
    }

    syncCloudAuthUI() {
      const res = _origSyncCloudAuthUI ? _origSyncCloudAuthUI.apply(this, arguments) : undefined;
      if (this._isPenchatMode) {
        this.syncPenchatMorePopoverUI();
        if (this._pcFinishHubState) {
          this._renderPenchatFinishHubBody();
        }
      }
      return res;
    }

    syncPenchatMorePopoverUI() {
      const isLoggedIn = Boolean(this.cloudUser && this.cloudUser.uid);
      const tier = isLoggedIn && typeof this.getUserSubscriptionTier === 'function'
        ? this.getUserSubscriptionTier()
        : 'free';
      const isPaid = Boolean(isLoggedIn && (tier === 'pro' || tier === 'premium'));
      const totalSlides = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
        ? this.lessonPlaylistSlides.length
        : 1;
      const selectedProDays = typeof this.getProSelectedShareExpiryDays === 'function'
        ? this.getProSelectedShareExpiryDays()
        : 7;

      // 1) 좌상단 [☰] 메뉴 내 PDF 페이지 태그 & 명함 상태 동기화
      const lblMenuPdf = document.getElementById('lblPcMenuPdfTag');
      if (lblMenuPdf) {
        lblMenuPdf.textContent = totalSlides > 1 ? `${totalSlides}p` : 'PDF';
      }
      const lblMenuBiz = document.getElementById('lblPcMenuBizTag');
      if (lblMenuBiz) {
        const cfg = typeof this.getPromoBannerConfig === 'function' ? this.getPromoBannerConfig() : null;
        const hasActive = Boolean(isPaid && cfg && cfg.enabled !== false && cfg.activePresetIndex >= 0 && (cfg.badgeText || cfg.orgText || cfg.messageText));
        if (hasActive) {
          lblMenuBiz.textContent = (cfg.badgeText || cfg.orgText || 'ON').slice(0, 8);
          lblMenuBiz.classList.add('is-active-biz');
        } else {
          lblMenuBiz.textContent = isPaid ? '설정' : 'PRO';
          lblMenuBiz.classList.remove('is-active-biz');
        }
      }

      // 2) 환경 설정 서랍 내 링크 만료 기한 줄 동기화
      const lblFreeExp = document.getElementById('lblPcSettingFreeExpiry');
      const grpProExp = document.getElementById('grpPcSettingProExpiry');
      if (lblFreeExp && grpProExp) {
        lblFreeExp.style.display = isPaid ? 'none' : 'inline-flex';
        grpProExp.style.display = isPaid ? 'grid' : 'none';
        if (isPaid) {
          grpProExp.querySelectorAll('[data-pc-set-exp]').forEach((chip) => {
            const d = parseInt(chip.getAttribute('data-pc-set-exp') || '7', 10);
            chip.classList.toggle('active', d === selectedProDays);
          });
        }
      }

      const pop = document.getElementById('pcMoreSharePopover');
      if (!pop) return;
      const quota = typeof this.getCurrentTierQuota === 'function' ? this.getCurrentTierQuota() : null;
      const usage = typeof this.getShareDailyUsageStatus === 'function' ? this.getShareDailyUsageStatus() : null;

      // 1) 필기 링크 복사 만료 기한 (Free: 3일 후 만료 배지 / Pro: 1일 · 7일 · 30일 선택 칩)
      const lblExp = document.getElementById('lblPcMoreStaticExpiry');
      const wrapExpChips = document.getElementById('wrapPcShareExpiryChips');
      if (lblExp && wrapExpChips) {
        lblExp.style.display = isPaid ? 'none' : 'inline-flex';
        wrapExpChips.style.display = isPaid ? 'inline-flex' : 'none';
        if (!isPaid) {
          lblExp.textContent = this._getPenchatShareExpiryText(true);
        } else {
          wrapExpChips.querySelectorAll('[data-pc-exp-days]').forEach((chip) => {
            const d = parseInt(chip.getAttribute('data-pc-exp-days') || '7', 10);
            chip.classList.toggle('active', d === selectedProDays);
          });
        }
      } else if (lblExp) {
        lblExp.textContent = this._getPenchatShareExpiryText(true);
      }

      // 2) PDF 내보내기 범위 칩 (2페이지 이상이면 [전체 Np | 현재], 1페이지면 PDF 태그)
      const wrapPdfChips = document.getElementById('wrapPcPdfScopeChips');
      const lblPdfSingle = document.getElementById('lblPcPdfSingleTag');
      const btnPdfAll = document.getElementById('btnPcPdfScopeAll');
      const btnPdfCur = document.getElementById('btnPcPdfScopeCur');
      if (totalSlides <= 1) {
        this._penchatPdfScope = 'all';
      }
      if (wrapPdfChips && lblPdfSingle) {
        wrapPdfChips.style.display = totalSlides > 1 ? 'inline-flex' : 'none';
        lblPdfSingle.style.display = totalSlides > 1 ? 'none' : 'inline-flex';
      }
      if (btnPdfAll) {
        btnPdfAll.textContent = `전체 ${totalSlides}p`;
        btnPdfAll.classList.toggle('active', this._penchatPdfScope !== 'current');
      }
      if (btnPdfCur) {
        btnPdfCur.classList.toggle('active', this._penchatPdfScope === 'current');
      }

      // 3) 클라우드 용량 태그
      const lblCloudCap = document.getElementById('lblPcMoreCloudUsage');
      if (lblCloudCap) {
        if (!isLoggedIn) {
          lblCloudCap.textContent = '로그인';
        } else {
          const usedB = typeof this.getUserCloudLibraryTotalBytes === 'function' ? this.getUserCloudLibraryTotalBytes() : 0;
          const usedStr = typeof this.formatBytesHuman === 'function' ? this.formatBytesHuman(usedB) : '0 KB';
          const maxStr = (quota && quota.maxCloudLabel) ? quota.maxCloudLabel : '100 MB';
          lblCloudCap.textContent = `${usedStr} / ${maxStr}`;
        }
      }

      // 4) 내 명함 현재 상태
      const dotCard = document.getElementById('dotPcMoreCardStatus');
      const lblCard = document.getElementById('lblPcMoreCardStatus');
      if (dotCard && lblCard) {
        const cfg = typeof this.getPromoBannerConfig === 'function' ? this.getPromoBannerConfig() : null;
        const validItems = (cfg && typeof this._getValidPromoPresetsWithIndex === 'function')
          ? this._getValidPromoPresetsWithIndex(cfg)
          : [];
        const hasActive = Boolean(isPaid && cfg && cfg.enabled !== false && cfg.activePresetIndex >= 0 && (cfg.badgeText || cfg.orgText || cfg.messageText));
        if (hasActive) {
          dotCard.style.display = 'inline-block';
          dotCard.classList.remove('is-off');
          dotCard.style.background = typeof this._getPromoThemeDotColor === 'function'
            ? this._getPromoThemeDotColor(cfg.theme)
            : '#059669';
          const rawName = cfg.badgeText || cfg.orgText || cfg.messageText || '명함 켜짐';
          lblCard.textContent = validItems.length > 0 ? `${rawName} ▾` : rawName;
        } else if (isPaid && validItems.length > 0) {
          dotCard.style.display = 'inline-block';
          dotCard.classList.add('is-off');
          dotCard.style.background = '';
          lblCard.textContent = '꺼짐 ▾';
        } else {
          dotCard.style.display = 'none';
          lblCard.textContent = isPaid ? '설정 ›' : '설정';
        }
      }

      // 5) 하단 요금제 · 한도 요약 박스
      const lblPlanBadge = document.getElementById('lblPcQuotaPlanBadge');
      const btnPlanAct = document.getElementById('btnPcQuotaAction');
      const lblLiveQuota = document.getElementById('lblPcQuotaLiveVal');
      const lblLinkQuota = document.getElementById('lblPcQuotaLinkVal');

      if (lblPlanBadge) {
        if (isPaid) lblPlanBadge.textContent = 'Pro 플랜';
        else lblPlanBadge.textContent = isLoggedIn ? 'Free 플랜' : 'Free · 비로그인';
      }

      if (btnPlanAct) {
        btnPlanAct.style.display = 'inline-flex';
        btnPlanAct.textContent = isPaid ? '플랜 관리 ↗' : 'Pro 업그레이드 ↗';
      }

      if (lblLiveQuota) {
        if (isPaid) {
          lblLiveQuota.textContent = '무제한 · 동시 3명';
        } else if (typeof this._isFreeLiveDailyQuotaExhaustedToday === 'function' && this._isFreeLiveDailyQuotaExhaustedToday()) {
          lblLiveQuota.textContent = '오늘 1회 사용 완료';
        } else {
          lblLiveQuota.textContent = '1회 10분 · 일 1회';
        }
      }

      if (lblLinkQuota) {
        if (isPaid) {
          lblLinkQuota.textContent = `${selectedProDays}일 만료 · 무제한`;
        } else {
          const days = (quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : 3;
          const limit = (usage && usage.dailyLimit) ? usage.dailyLimit : 5;
          const rem = (usage && typeof usage.remainingCount === 'number') ? usage.remainingCount : limit;
          lblLinkQuota.textContent = `${days}일 만료 · 오늘 ${rem}/${limit}건`;
        }
      }
    }

    // =========================================================================
    // 4-B. 클라우드 보관함 '수신자 열람 확인' & [Step 2] 쌍방향 Append 클립 · 보드 잠금 데이터 계층
    // =========================================================================
    async createCloudSharePackage() {
      const uploadedShortId = _origCreateCloudSharePackage
        ? await _origCreateCloudSharePackage.apply(this, arguments)
        : null;
      if (this._isPenchatMode && uploadedShortId && /^s[a-z0-9]{10,32}$/.test(String(uploadedShortId))) {
        this._ensurePenchatBoardMetaRegisteredOnCreate(String(uploadedShortId)).catch(() => { });
      }
      return uploadedShortId;
    }

    async _issueOrSyncRefPlaylistShareLink() {
      const shareUrl = _origIssueOrSyncRefPlaylistShareLink
        ? await _origIssueOrSyncRefPlaylistShareLink.apply(this, arguments)
        : null;
      if (this._isPenchatMode && typeof shareUrl === 'string') {
        const m = shareUrl.match(/(?:\?|&)s=(s[a-z0-9]{10,32})(?:&|$)/);
        if (m && m[1]) {
          this._ensurePenchatBoardMetaRegisteredOnCreate(m[1]).catch(() => { });
        }
      }
      return shareUrl;
    }

    async _sha256HexUtf8(inputStr) {
      const str = String(inputStr || '');
      const bytes = (typeof TextEncoder !== 'undefined')
        ? new TextEncoder().encode(str)
        : Uint8Array.from(unescape(encodeURIComponent(str)), (c) => c.charCodeAt(0));
      if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
      // 비보안(LAN IP http) 환경 폴백용 순수 JS SHA-256
      const K = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
      ];
      const rotr = (n, x) => (x >>> n) | (x << (32 - n));
      const l = bytes.length;
      const bitLenHi = Math.floor((l * 8) / 0x100000000);
      const bitLenLo = (l * 8) >>> 0;
      const padLen = ((l + 9 + 63) >> 6) << 6;
      const buf = new Uint8Array(padLen);
      buf.set(bytes);
      buf[l] = 0x80;
      const dv = new DataView(buf.buffer);
      dv.setUint32(padLen - 8, bitLenHi, false);
      dv.setUint32(padLen - 4, bitLenLo, false);
      let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
      let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
      const W = new Uint32Array(64);
      for (let off = 0; off < padLen; off += 64) {
        for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4, false);
        for (let i = 16; i < 64; i++) {
          const s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
          const s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
          W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
        }
        let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
        for (let i = 0; i < 64; i++) {
          const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
          const ch = (e & f) ^ ((~e) & g);
          const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
          const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
          const maj = (a & b) ^ (a & c) ^ (b & c);
          const t2 = (S0 + maj) >>> 0;
          h = g; g = f; f = e; e = (d + t1) >>> 0;
          d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
      }
      return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => v.toString(16).padStart(8, '0')).join('');
    }

    _loadPenchatBoardOwnerSecretsMap() {
      try {
        const raw = localStorage.getItem('pc_board_owner_secrets_v1');
        const parsed = raw ? JSON.parse(raw) : null;
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch (_) {
        return {};
      }
    }

    _getSavedPenchatBoardOwnerSecret(shortId) {
      if (!shortId || !/^s[a-z0-9]{10,32}$/.test(String(shortId))) return '';
      const map = this._loadPenchatBoardOwnerSecretsMap();
      const entry = map[String(shortId)];
      if (!entry) return '';
      const sec = typeof entry === 'string' ? entry : String(entry.secret || '');
      return /^[A-Za-z0-9_-]{24,80}$/.test(sec) ? sec : '';
    }

    _getOrCreatePenchatBoardOwnerSecret(shortId) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return '';
      const existing = this._getSavedPenchatBoardOwnerSecret(sid);
      if (existing) return existing;
      const secret = 'sec_' + this._generateSecureRandomAlphaNum(32);
      try {
        const map = this._loadPenchatBoardOwnerSecretsMap();
        map[sid] = { secret, t: Date.now() };
        const keys = Object.keys(map);
        if (keys.length > 220) {
          keys
            .sort((a, b) => (Number(map[a] && map[a].t) || 0) - (Number(map[b] && map[b].t) || 0))
            .slice(0, keys.length - 180)
            .forEach((k) => { delete map[k]; });
        }
        localStorage.setItem('pc_board_owner_secrets_v1', JSON.stringify(map));
      } catch (_) { }
      return secret;
    }

    async _canCurrentClientManagePenchatBoard(shortId, boardMeta = null, pkg = null) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return false;
      const curUid = (this.cloudUser && this.cloudUser.uid) ? String(this.cloudUser.uid) : '';
      if (curUid) {
        if (boardMeta && boardMeta.ownerUid && String(boardMeta.ownerUid) === curUid) return true;
        if (pkg && pkg.ownerUid && String(pkg.ownerUid) === curUid) return true;
      }
      const localSecret = this._getSavedPenchatBoardOwnerSecret(sid);
      if (!localSecret) return false;
      if (!boardMeta || !boardMeta.ownerSecretHash) return true;
      const localHash = await this._sha256HexUtf8(localSecret);
      return localHash.toLowerCase() === String(boardMeta.ownerSecretHash).toLowerCase();
    }

    _getPenchatBoardEffectiveExpireAtMs(shortId = '') {
      if (
        this._lastPenchatBoardShareMeta &&
        this._lastPenchatBoardShareMeta.shortId === shortId &&
        Number(this._lastPenchatBoardShareMeta.expiresAt) > 0
      ) {
        return Number(this._lastPenchatBoardShareMeta.expiresAt);
      }
      const isLoggedIn = Boolean(this.cloudUser && this.cloudUser.uid);
      const tier = isLoggedIn && typeof this.getUserSubscriptionTier === 'function'
        ? this.getUserSubscriptionTier()
        : 'free';
      const quota = typeof this.getCurrentTierQuota === 'function' ? this.getCurrentTierQuota() : null;
      const days = (tier === 'pro' || tier === 'premium')
        ? ((quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : (typeof this.getProSelectedShareExpiryDays === 'function' ? this.getProSelectedShareExpiryDays() : 7))
        : ((quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : 3);
      return Date.now() + days * 24 * 60 * 60 * 1000;
    }

    async _ensurePenchatBoardMetaRegisteredOnCreate(shortId, initialLocked = false) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return null;
      if (typeof window !== 'undefined' && window.location && !/^https?:$/i.test(window.location.protocol)) {
        return null;
      }
      const secret = this._getOrCreatePenchatBoardOwnerSecret(sid);
      const secretHash = await this._sha256HexUtf8(secret);
      const ownerUid = (this.cloudUser && this.cloudUser.uid)
        ? String(this.cloudUser.uid)
        : (typeof this._getOrCreateGuestShareDeviceId === 'function' ? this._getOrCreateGuestShareDeviceId() : 'anonymous');
      const nowMs = Date.now();
      const expireAtMs = this._getPenchatBoardEffectiveExpireAtMs(sid);
      const fields = {
        shortId: { stringValue: sid },
        ownerUid: { stringValue: ownerUid },
        ownerSecretHash: { stringValue: secretHash },
        isLocked: { booleanValue: Boolean(initialLocked) },
        createdAt: { integerValue: String(nowMs) },
        updatedAt: { integerValue: String(nowMs) },
        expireAt: { timestampValue: new Date(expireAtMs).toISOString() }
      };
      const requireAuth = Boolean(this.cloudUser && this.cloudUser.uid);
      const headers = typeof this._buildFirestoreRestHeaders === 'function'
        ? await this._buildFirestoreRestHeaders(true, requireAuth)
        : { 'Content-Type': 'application/json' };
      const url = `https://firestore.googleapis.com/v1/projects/${this._firebaseProjectId}/databases/(default)/documents/shared_board_meta/${encodeURIComponent(sid)}?currentDocument.exists=false`;
      const res = await fetch(url, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ fields })
      });
      if (res && res.ok) {
        return {
          exists: true,
          shortId: sid,
          ownerUid,
          ownerSecretHash: secretHash,
          isLocked: Boolean(initialLocked),
          createdAt: nowMs,
          updatedAt: nowMs,
          expireAt: expireAtMs
        };
      }
      return null;
    }

    async fetchPenchatBoardMeta(shortId) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return null;
      if (typeof window !== 'undefined' && window.location && !/^https?:$/i.test(window.location.protocol)) {
        return null;
      }
      const url = `https://firestore.googleapis.com/v1/projects/${this._firebaseProjectId}/databases/(default)/documents/shared_board_meta/${encodeURIComponent(sid)}`;
      const res = await fetch(url, { cache: 'no-store' }).catch(() => null);
      if (!res || res.status === 404) {
        return { exists: false, shortId: sid, isLocked: false };
      }
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      const f = (data && data.fields) || {};
      return {
        exists: true,
        shortId: sid,
        ownerUid: (f.ownerUid && f.ownerUid.stringValue) || '',
        ownerSecretHash: (f.ownerSecretHash && f.ownerSecretHash.stringValue) || '',
        isLocked: Boolean(f.isLocked && f.isLocked.booleanValue === true),
        proofNonce: (f.proofNonce && f.proofNonce.stringValue) || '',
        createdAt: Number(f.createdAt && f.createdAt.integerValue) || 0,
        updatedAt: Number(f.updatedAt && f.updatedAt.integerValue) || 0,
        expireAt: (f.expireAt && f.expireAt.timestampValue) ? (Date.parse(f.expireAt.timestampValue) || 0) : 0
      };
    }

    async setPenchatBoardLockedState(shortId, nextLocked) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return { ok: false, reason: 'INVALID_ID' };
      const targetLocked = Boolean(nextLocked);
      let meta = await this.fetchPenchatBoardMeta(sid);

      // 메타 문서가 아직 생성되지 않은 보드인 경우 소유자 초기화 시도
      if (!meta || !meta.exists) {
        const created = await this._ensurePenchatBoardMetaRegisteredOnCreate(sid, targetLocked);
        if (created) {
          this._pingPenchatBoardLockSignalRTDB(sid);
          return { ok: true, isLocked: targetLocked, meta: created };
        }
        meta = await this.fetchPenchatBoardMeta(sid);
        if (!meta || !meta.exists) return { ok: false, reason: 'META_NOT_FOUND' };
      }

      const nowMs = Date.now();
      const isLoggedInOwner = Boolean(
        this.cloudUser &&
        this.cloudUser.uid &&
        meta.ownerUid &&
        String(this.cloudUser.uid) === String(meta.ownerUid)
      );

      const metaDocPath = `projects/${this._firebaseProjectId}/databases/(default)/documents/shared_board_meta/${sid}`;
      const baseMetaFields = {
        shortId: { stringValue: sid },
        ownerUid: { stringValue: meta.ownerUid },
        ownerSecretHash: { stringValue: meta.ownerSecretHash },
        isLocked: { booleanValue: targetLocked },
        createdAt: { integerValue: String(meta.createdAt || nowMs) },
        updatedAt: { integerValue: String(nowMs) }
      };
      if (meta.expireAt > 0) {
        baseMetaFields.expireAt = { timestampValue: new Date(meta.expireAt).toISOString() };
      }

      if (isLoggedInOwner) {
        if (meta.proofNonce) {
          baseMetaFields.proofNonce = { stringValue: meta.proofNonce };
        }
        const headers = await this._buildFirestoreRestHeaders(true, true);
        const url = `https://firestore.googleapis.com/v1/${metaDocPath}?currentDocument.exists=true`;
        const res = await fetch(url, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ fields: baseMetaFields })
        }).catch(() => null);
        if (res && res.ok) {
          this._pingPenchatBoardLockSignalRTDB(sid);
          return { ok: true, isLocked: targetLocked };
        }
      }

      // 비로그인(또는 다른 계정 상태) 생성자: localStorage에 보관된 ownerSecret 1회용 해시 증명으로 원자적(:commit) 잠금 전환
      const localSecret = this._getSavedPenchatBoardOwnerSecret(sid);
      if (!localSecret) return { ok: false, reason: 'NO_OWNER_PERMISSION' };
      const localHash = await this._sha256HexUtf8(localSecret);
      if (localHash.toLowerCase() !== String(meta.ownerSecretHash || '').toLowerCase()) {
        return { ok: false, reason: 'SECRET_MISMATCH' };
      }

      const nonce = 'n' + this._generateSecureRandomAlphaNum(18);
      const authDocPath = `projects/${this._firebaseProjectId}/databases/(default)/documents/shared_board_auth/${sid}_${nonce}`;
      const commitBody = {
        writes: [
          {
            update: {
              name: authDocPath,
              fields: {
                shortId: { stringValue: sid },
                nonce: { stringValue: nonce },
                secret: { stringValue: localSecret },
                action: { stringValue: 'set_lock' },
                isLocked: { booleanValue: targetLocked },
                createdAt: { integerValue: String(nowMs) }
              }
            },
            currentDocument: { exists: false }
          },
          {
            update: {
              name: metaDocPath,
              fields: {
                ...baseMetaFields,
                proofNonce: { stringValue: nonce }
              }
            },
            currentDocument: { exists: true }
          }
        ]
      };

      const commitUrl = `https://firestore.googleapis.com/v1/projects/${this._firebaseProjectId}/databases/(default)/documents:commit`;
      const commitRes = await fetch(commitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commitBody)
      }).catch(() => null);

      if (commitRes && commitRes.ok) {
        this._pingPenchatBoardLockSignalRTDB(sid);
        return { ok: true, isLocked: targetLocked };
      }
      return { ok: false, reason: 'COMMIT_FAILED', status: commitRes ? commitRes.status : 0 };
    }

    _pingPenchatBoardLockSignalRTDB(shortId) {
      if (!shortId || !/^s[a-z0-9]{10,32}$/.test(String(shortId))) return;
      if (typeof window === 'undefined' || typeof fetch !== 'function') return;
      if (window.location && !/^https?:$/i.test(window.location.protocol)) return;
      const url = `${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(shortId)}.json`;
      fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lockUpdatedAt: { '.sv': 'timestamp' } }),
        keepalive: true
      }).catch(() => { });
    }

    async fetchPenchatBoardRtdbSignal(shortId) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid) || typeof fetch !== 'function') return null;
      const url = `${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(sid)}.json`;
      const res = await fetch(url, { cache: 'no-store' }).catch(() => null);
      if (!res || !res.ok) return null;
      return await res.json().catch(() => null);
    }

    async appendPenchatBoardClip(shortId, clipObj, rawAudioMap = null, options = null) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) {
        throw new Error('INVALID_BOARD_ID');
      }
      const meta = await this.fetchPenchatBoardMeta(sid);
      if (meta && meta.isLocked) {
        const lockErr = new Error('BOARD_LOCKED');
        lockErr.code = 'BOARD_LOCKED';
        throw lockErr;
      }

      const rtdbSig = await this.fetchPenchatBoardRtdbSignal(sid);
      let startSeq = Math.max(2, (Number(rtdbSig && rtdbSig.latestClipSeq) || 1) + 1);
      if (startSeq > 30) {
        const capErr = new Error('BOARD_CLIP_LIMIT_REACHED');
        capErr.code = 'BOARD_CLIP_LIMIT_REACHED';
        throw capErr;
      }

      const baseUid = (this.cloudUser && this.cloudUser.uid)
        ? String(this.cloudUser.uid)
        : (typeof this._getOrCreateGuestShareDeviceId === 'function' ? this._getOrCreateGuestShareDeviceId() : 'anonymous');
      const expireAtMs = (options && Number(options.expireAtMs) > 0)
        ? Number(options.expireAtMs)
        : ((meta && meta.expireAt > 0) ? meta.expireAt : (Date.now() + 30 * 24 * 60 * 60 * 1000));

      let audioChunks = null;
      if (rawAudioMap && typeof rawAudioMap === 'object' && Object.keys(rawAudioMap).length > 0) {
        const audioPacked = await this._compressUtf8StringToCloudPayload(JSON.stringify(rawAudioMap));
        if (audioPacked && audioPacked.byteLength > 0) {
          audioChunks = this._splitUint8ArrayIntoFirestoreChunks(audioPacked.bytes, 950000);
          if (audioChunks.length > 10) {
            const sizeErr = new Error('CLIP_AUDIO_TOO_LARGE');
            sizeErr.code = 'CLIP_AUDIO_TOO_LARGE';
            throw sizeErr;
          }
        }
      }

      for (let seq = startSeq; seq <= 30; seq++) {
        const clipDocId = `${sid}_c_${seq}`;
        const finalClip = {
          ...clipObj,
          clipSeq: seq,
          shortId: sid,
          createdAt: Date.now(),
          _hasLazyClipAudio: Boolean(audioChunks && audioChunks.length > 0),
          _audioChunkCount: audioChunks ? audioChunks.length : 0
        };
        const packedClip = await this._compressUtf8StringToCloudPayload(JSON.stringify(finalClip));
        try {
          // 1) 필요 시 음성 청크 선업로드
          if (audioChunks && audioChunks.length > 0) {
            await Promise.all(audioChunks.map((cBytes, idx) =>
              this._firestoreRestWriteSingleDoc(
                'shared_board_clips',
                `${clipDocId}_audio_${idx}`,
                '',
                {
                  bytesPayload: cBytes,
                  ownerUid: `chunk_audio_${baseUid}`,
                  expireAtMs,
                  createOnly: true
                }
              )
            ));
          }
          // 2) 클립 매니페스트(필기 좌표 + 메타) Create-Only 원자적 등록
          await this._firestoreRestWriteSingleDoc(
            'shared_board_clips',
            clipDocId,
            '',
            {
              bytesPayload: packedClip.bytes,
              ownerUid: baseUid,
              expireAtMs,
              createOnly: true
            }
          );

          // 3) RTDB 실시간 latestClipSeq · replies 카운터 즉시 브로드캐스트
          const authorTitle = String(finalClip.authorName || finalClip.title || '').trim().slice(0, 32);
          const rtdbPayload = {
            replies: { '.sv': { increment: 1 } },
            latestClipSeq: seq,
            lastRepliedAt: { '.sv': 'timestamp' }
          };
          if (authorTitle) rtdbPayload.lastReplyAuthor = authorTitle;
          fetch(`${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(sid)}.json`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rtdbPayload),
            keepalive: true
          }).catch(() => { });

          return { ok: true, seq, clipDocId, clip: finalClip };
        } catch (err) {
          const st = Number(err && err.httpStatus) || 0;
          // 동시 작성자가 같은 seq를 먼저 선점(400 FAILED_PRECONDITION / 409)한 경우 즉시 다음 seq로 자동 재시도!
          if ((st === 400 || st === 409) && seq < 30) {
            continue;
          }
          throw err;
        }
      }
      throw new Error('BOARD_CLIP_LIMIT_REACHED');
    }

    async fetchPenchatBoardClips(shortId, maxKnownSeq = 0) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return [];
      let targetMaxSeq = Number(maxKnownSeq) || 0;
      if (targetMaxSeq < 2) {
        const sig = await this.fetchPenchatBoardRtdbSignal(sid);
        targetMaxSeq = Number(sig && sig.latestClipSeq) || 0;
      }
      if (targetMaxSeq < 2) return [];
      const cappedMax = Math.min(30, Math.max(2, Math.floor(targetMaxSeq)));
      const tasks = [];
      for (let seq = 2; seq <= cappedMax; seq++) {
        tasks.push(
          this._firestoreRestReadDoc('shared_board_clips', `${sid}_c_${seq}`, true)
            .then((doc) => (doc && typeof doc === 'object' ? { ...doc, clipSeq: seq } : null))
            .catch(() => null)
        );
      }
      const results = await Promise.all(tasks);
      return results.filter(Boolean).sort((a, b) => (a.clipSeq || 0) - (b.clipSeq || 0));
    }

    async hydratePenchatBoardClipAudio(shortId, seq, chunkCount = 1) {
      const sid = String(shortId || '').trim();
      const sNum = Math.floor(Number(seq) || 0);
      const cnt = Math.min(10, Math.max(1, Math.floor(Number(chunkCount) || 1)));
      if (!/^s[a-z0-9]{10,32}$/.test(sid) || sNum < 2 || sNum > 30) return null;

      const chunkUrls = [];
      for (let i = 0; i < cnt; i++) {
        chunkUrls.push(
          `https://firestore.googleapis.com/v1/projects/${this._firebaseProjectId}/databases/(default)/documents/shared_board_clips/${encodeURIComponent(`${sid}_c_${sNum}_audio_${i}`)}`
        );
      }
      const rawChunks = await Promise.all(chunkUrls.map(async (u) => {
        const r = await this._fetchFirestoreDocWithRetry(u);
        if (!r || !r.ok) throw new Error('CLIP_AUDIO_CHUNK_FETCH_FAIL');
        const d = await r.json();
        const b64 = d && d.fields && (
          (d.fields.jsonPayload && d.fields.jsonPayload.bytesValue) ||
          (d.fields.bytesPayload && d.fields.bytesPayload.bytesValue)
        );
        if (!b64) throw new Error('CLIP_AUDIO_CHUNK_EMPTY');
        return this._cloudBase64ToBytes(b64);
      }));

      let totalLen = 0;
      rawChunks.forEach((u8) => { totalLen += u8.byteLength; });
      const merged = new Uint8Array(totalLen);
      let off = 0;
      rawChunks.forEach((u8) => {
        merged.set(u8, off);
        off += u8.byteLength;
      });
      const pInfo = await this._decodeFirestoreDocPayload({
        bytesValue: this._cloudBytesToBase64(merged)
      });
      return (pInfo && pInfo.ok && pInfo.utf8Text) ? JSON.parse(pInfo.utf8Text) : null;
    }

    _recordLastPenchatBoardShareMeta(shortId) {
      if (!shortId || !/^s[a-z0-9]{10,32}$/.test(String(shortId))) return;
      const isLoggedIn = Boolean(this.cloudUser && this.cloudUser.uid);
      const tier = isLoggedIn && typeof this.getUserSubscriptionTier === 'function'
        ? this.getUserSubscriptionTier()
        : 'free';
      const quota = typeof this.getCurrentTierQuota === 'function' ? this.getCurrentTierQuota() : null;
      const days = (tier === 'pro' || tier === 'premium')
        ? ((quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : 7)
        : ((quota && Number(quota.shareExpiryDays) > 0) ? Number(quota.shareExpiryDays) : 3);
      const expiresAt = Date.now() + days * 24 * 60 * 60 * 1000;
      this._lastPenchatBoardShareMeta = {
        shortId: String(shortId),
        expiresAt,
        createdAt: Date.now()
      };

      // 마무리 허브에서 클라우드 저장을 먼저 하고 이어서 링크를 발급한 경우에도 보관함 항목에 즉시 열람 통계 연결!
      if (
        this._pcFinishHubState &&
        this._pcFinishHubState.doneCloud &&
        this._pcFinishHubState.savedCloudItemId &&
        Array.isArray(this.myLibraryCache)
      ) {
        const savedItem = this.myLibraryCache.find(it => it && String(it.id) === String(this._pcFinishHubState.savedCloudItemId));
        if (savedItem) {
          savedItem._tempShareId = String(shortId);
          savedItem._tempShareExpiresAt = expiresAt;
          this._lastPenchatBoardShareMeta = null;
          if (typeof this._saveMyLibraryCacheForCurrentUser === 'function') {
            this._saveMyLibraryCacheForCurrentUser();
          }
          if (typeof this.renderMyLibraryList === 'function') {
            this.renderMyLibraryList();
          }
          if (typeof this._persistCloudItemMetadataChange === 'function') {
            this._persistCloudItemMetadataChange(savedItem).catch(() => { });
          }
        }
      }
    }

    async restoreFromCloudShareId(shortId, isStudent = false) {
      this._activeSharedShortId = '';
      this._pendingRestoringShortId = (shortId && /^s[a-z0-9]{10,32}$/.test(String(shortId))) ? String(shortId) : '';
      let res;
      try {
        res = _origRestoreFromCloudShareId
          ? await _origRestoreFromCloudShareId.apply(this, arguments)
          : undefined;
      } finally {
        this._pendingRestoringShortId = '';
      }
      if (this._isPenchatMode && shortId && /^s[a-z0-9]{10,32}$/.test(String(shortId))) {
        const viewerReady = Boolean(
          this._viewerPkg &&
          ((typeof this._isSmartNoteViewerOverlayOpen === 'function' && this._isSmartNoteViewerOverlayOpen()) ||
            this.isStudentAudioVideoOnlyMode)
        );
        if (viewerReady) {
          const isSelfAuthor = Boolean(
            this.cloudUser &&
            this.cloudUser.uid &&
            this._viewerPkg &&
            this._viewerPkg.ownerUid &&
            String(this.cloudUser.uid) === String(this._viewerPkg.ownerUid)
          );
          if (!isSelfAuthor) {
            this._activeSharedShortId = String(shortId);
            this._recordPenchatShareStatEvent(this._activeSharedShortId, 'views');
          }
        }
      }
      return res;
    }

    playAudioSync(fromMs = null, forceMode = null) {
      this._clearPenchatReplayAutoReturnTimer();
      const res = _origPlayAudioSync ? _origPlayAudioSync.apply(this, arguments) : undefined;
      if (
        this._isPenchatMode &&
        this._activeSharedShortId &&
        /^s[a-z0-9]{10,32}$/.test(this._activeSharedShortId)
      ) {
        const isLocalDraft = Boolean(
          this._viewerPkg && (this._viewerPkg._isLocalPreview || this._viewerPkg._isPromoBannerDraftPreview)
        );
        if (!isLocalDraft) {
          this._recordPenchatShareStatEvent(this._activeSharedShortId, 'plays');
        }
      }
      return res;
    }

    _recordPenchatShareStatEvent(shortId, field = 'views') {
      if (!shortId || !/^s[a-z0-9]{10,32}$/.test(String(shortId))) return;
      if (field !== 'views' && field !== 'plays') return;
      if (typeof window === 'undefined' || typeof fetch !== 'function') return;
      if (window.location && !/^https?:$/i.test(window.location.protocol)) return;
      const dedupKey = `pc_rtdb_stat_${field}_${shortId}`;
      try {
        if (window.sessionStorage && window.sessionStorage.getItem(dedupKey) === '1') {
          return;
        }
        if (window.sessionStorage) {
          window.sessionStorage.setItem(dedupKey, '1');
        }
      } catch (_) { }

      const url = `${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(shortId)}.json`;
      fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          [field]: { '.sv': { increment: 1 } },
          lastViewedAt: { '.sv': 'timestamp' }
        }),
        keepalive: true
      }).catch(() => { });
    }

    async saveCurrentToMyLibrary() {
      const pendingQuickShare = this._lastPenchatBoardShareMeta
        ? { ...this._lastPenchatBoardShareMeta }
        : null;
      const args = arguments;
      const res = _origSaveCurrentToMyLibrary
        ? await this._withDetachedOneTakeSharedAudio(() => _origSaveCurrentToMyLibrary.apply(this, args))
        : null;
      if (
        this._isPenchatMode &&
        pendingQuickShare &&
        /^s[a-z0-9]{10,32}$/.test(pendingQuickShare.shortId) &&
        this._activeLoadedCloudLibraryMeta &&
        this._activeLoadedCloudLibraryMeta.id &&
        Array.isArray(this.myLibraryCache)
      ) {
        const savedId = String(this._activeLoadedCloudLibraryMeta.id);
        const savedItem = this.myLibraryCache.find(it => it && String(it.id) === savedId);
        if (savedItem) {
          savedItem._tempShareId = pendingQuickShare.shortId;
          savedItem._tempShareExpiresAt = Number(pendingQuickShare.expiresAt) || 0;
          this._lastPenchatBoardShareMeta = null;
          if (typeof this._saveMyLibraryCacheForCurrentUser === 'function') {
            this._saveMyLibraryCacheForCurrentUser();
          }
          if (typeof this.renderMyLibraryList === 'function') {
            this.renderMyLibraryList();
          }
          if (typeof this._persistCloudItemMetadataChange === 'function') {
            this._persistCloudItemMetadataChange(savedItem).catch(() => { });
          }
        }
      }
      if (this._isPenchatMode && res && this._pcFinishHubState) {
        this._pcFinishHubState.doneCloud = true;
        this._pcFinishHubState.cloudDrawerOpen = false;
        this._pcFinishHubState.savedCloudItemId = String(
          res.id || (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.id) || ''
        );
        this._renderPenchatFinishHubBody();
      }
      return res;
    }

    _finalizeDirectWorkspaceOpenAfterLoad() {
      if (this._isPenchatMode) {
        this._resetPenchatSharedZoomState(true);
      }
      const res = _origFinalizeDirectWorkspaceOpen
        ? _origFinalizeDirectWorkspaceOpen.apply(this, arguments)
        : undefined;
      if (this._isPenchatMode) {
        this.hidePenchatInstantLinkBanner();
        if (Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 1) {
          this._bindInMemoryOneTakeAudioRefs(this.lessonPlaylistSlides);
          const curSl = this.lessonPlaylistSlides[this.lessonPlaylistIndex || 0];
          if (curSl && curSl.audioSyncData) {
            this.audioSyncData = curSl.audioSyncData;
          }
        }
        this._pcBoardSessionId = 'pcb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
        this._pcAutoSavedVaultItemId = (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.id)
          ? String(this._activeLoadedCloudLibraryMeta.id)
          : '';
        this._pcLastAutoSavedSig = this._computePenchatBoardQuickContentSig();
        this.refreshPenchatThumbnails();
        this.syncPenchatEmptyGuideUI();
      }
      return res;
    }

    // =========================================================================
    // [1안 자동 저장 & 이 기기 최근 보낸 보드 보관함 & 유령 답장 알림 원천 해결]
    // =========================================================================
    _loadPenchatLocalSentBoardsRaw() {
      try {
        const raw = localStorage.getItem('pc_local_sent_boards_v1');
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter((x) => x && typeof x === 'object' && /^s[a-z0-9]{10,32}$/.test(String(x.shortId || ''))) : [];
      } catch (_) {
        return [];
      }
    }

    _savePenchatLocalSentBoardsRaw(list) {
      try {
        const clean = (Array.isArray(list) ? list : [])
          .filter((x) => x && /^s[a-z0-9]{10,32}$/.test(String(x.shortId || '')))
          .slice(0, 45);
        localStorage.setItem('pc_local_sent_boards_v1', JSON.stringify(clean));
      } catch (_) { }
    }

    _migrateLegacyOwnerSecretsToLocalBoards() {
      try {
        const secMap = this._loadPenchatBoardOwnerSecretsMap();
        const sids = Object.keys(secMap).filter((k) => /^s[a-z0-9]{10,32}$/.test(k));
        if (!sids.length) return;
        const curList = this._loadPenchatLocalSentBoardsRaw();
        const knownSids = new Set();
        curList.forEach((b) => {
          knownSids.add(String(b.shortId));
          if (Array.isArray(b.historyShortIds)) b.historyShortIds.forEach((h) => knownSids.add(String(h)));
        });
        let changed = false;
        const now = Date.now();
        sids.forEach((sid) => {
          if (knownSids.has(sid)) return;
          const entry = secMap[sid];
          const ts = Math.max(0, Number(entry && entry.t) || 0) || now;
          if (now - ts > 35 * 24 * 60 * 60 * 1000) return;
          const d = new Date(ts);
          const pad = (n) => String(n).padStart(2, '0');
          curList.push({
            boardSessionId: `legacy_${sid}`,
            shortId: sid,
            historyShortIds: [sid],
            title: `공유 보드 (${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())})`,
            pageCount: 1,
            hasAudio: false,
            createdAt: ts,
            updatedAt: ts,
            expiresAt: ts + 7 * 24 * 60 * 60 * 1000,
            cloudItemId: ''
          });
          changed = true;
        });
        if (changed) {
          curList.sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0));
          this._savePenchatLocalSentBoardsRaw(curList);
        }
      } catch (_) { }
    }

    _upsertPenchatLocalSentBoard({ shortId, title, pageCount = 1, hasAudio = false, expiresAt = 0, cloudItemId = '' }) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return;
      const list = this._loadPenchatLocalSentBoardsRaw();
      const sessId = this._pcBoardSessionId || `pcb_${Date.now().toString(36)}`;
      const now = Date.now();
      let idx = list.findIndex((x) => (x.boardSessionId && x.boardSessionId === sessId) || x.shortId === sid);
      if (idx >= 0) {
        const prev = list[idx];
        const hist = new Set(Array.isArray(prev.historyShortIds) ? prev.historyShortIds : [prev.shortId]);
        hist.add(sid);
        const updated = {
          ...prev,
          boardSessionId: sessId,
          shortId: sid,
          historyShortIds: Array.from(hist),
          title: title || prev.title || '공유 보드',
          pageCount: Math.max(1, Number(pageCount) || 1),
          hasAudio: Boolean(hasAudio),
          updatedAt: now,
          expiresAt: expiresAt || prev.expiresAt || (now + 3 * 24 * 60 * 60 * 1000),
          cloudItemId: cloudItemId || prev.cloudItemId || ''
        };
        list.splice(idx, 1);
        list.unshift(updated);
      } else {
        list.unshift({
          boardSessionId: sessId,
          shortId: sid,
          historyShortIds: [sid],
          title: title || '공유 보드',
          pageCount: Math.max(1, Number(pageCount) || 1),
          hasAudio: Boolean(hasAudio),
          createdAt: now,
          updatedAt: now,
          expiresAt: expiresAt || (now + 3 * 24 * 60 * 60 * 1000),
          cloudItemId: cloudItemId || ''
        });
      }
      this._savePenchatLocalSentBoardsRaw(list);
    }

    _removePenchatLocalSentBoardByShortId(shortId) {
      const sid = String(shortId || '').trim();
      if (!sid) return;
      const list = this._loadPenchatLocalSentBoardsRaw().filter((x) => x.shortId !== sid && !(Array.isArray(x.historyShortIds) && x.historyShortIds.includes(sid)));
      this._savePenchatLocalSentBoardsRaw(list);
      try {
        const secMap = this._loadPenchatBoardOwnerSecretsMap();
        if (secMap[sid]) {
          delete secMap[sid];
          localStorage.setItem('pc_board_owner_secrets_v1', JSON.stringify(secMap));
        }
      } catch (_) { }
      this._markPenchatBoardRepliesSeen(sid, Date.now());
    }

    _getVisibleOrphanLocalSentBoards() {
      const localList = this._loadPenchatLocalSentBoardsRaw();
      if (!localList.length) return [];
      const isLogged = Boolean(this.cloudUser && this.cloudUser.uid);
      if (!isLogged) return localList;
      const cloudSids = new Set();
      const cloudIds = new Set();
      (Array.isArray(this.myLibraryCache) ? this.myLibraryCache : []).forEach((it) => {
        if (!it || (typeof this._isCloudItemTrashed === 'function' && this._isCloudItemTrashed(it))) return;
        if (it.id) cloudIds.add(String(it.id));
        this._collectPenchatItemShareIds(it).forEach((s) => cloudSids.add(s));
      });
      return localList.filter((b) => {
        if (b.cloudItemId && cloudIds.has(String(b.cloudItemId))) return false;
        if (cloudSids.has(String(b.shortId))) return false;
        if (Array.isArray(b.historyShortIds) && b.historyShortIds.some((h) => cloudSids.has(String(h)))) return false;
        return true;
      });
    }

    _getSmartPenchatAutoBoardTitle() {
      if (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.title) {
        return String(this._activeLoadedCloudLibraryMeta.title).trim();
      }
      if (this._pcAutoSavedVaultItemId && Array.isArray(this.myLibraryCache)) {
        const hit = this.myLibraryCache.find((it) => it && String(it.id) === String(this._pcAutoSavedVaultItemId));
        if (hit && hit.title) return String(hit.title).trim();
      }
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const timeTag = `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
      if (this._pcImportedDocTitleHint) {
        return `${this._pcImportedDocTitleHint} (${timeTag})`;
      }
      return `보드 ${timeTag}`;
    }

    async _autoSaveCurrentPenchatBoardToVault({ shortId = '', hasAudio = false, mode = 'static', showToastOnDone = false } = {}) {
      if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
        this.saveCurrentSlideIntoPlaylist();
      }
      const slidesSrc = (typeof this._getActiveSlidesForExport === 'function')
        ? this._getActiveSlidesForExport()
        : (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0
          ? this.lessonPlaylistSlides
          : [this.serializeFullSlideState('보드')]);
      const pageCnt = Array.isArray(slidesSrc) ? Math.max(1, slidesSrc.length) : 1;
      const autoTitle = this._getSmartPenchatAutoBoardTitle();
      const shareMeta = (shortId && this._lastPenchatBoardShareMeta && this._lastPenchatBoardShareMeta.shortId === shortId)
        ? this._lastPenchatBoardShareMeta
        : null;
      const expiresAt = shareMeta ? (Number(shareMeta.expiresAt) || 0) : 0;

      // 1) 비로그인 상태: 이 기기 최근 보낸 보드 보관함에 자동 저장
      if (!this.cloudUser || !this.cloudUser.uid) {
        if (shortId) {
          this._upsertPenchatLocalSentBoard({
            shortId,
            title: autoTitle,
            pageCount: pageCnt,
            hasAudio,
            expiresAt,
            cloudItemId: ''
          });
        }
        this._pcLastAutoSavedSig = this._computePenchatBoardQuickContentSig();
        return { savedCloud: false, savedLocal: Boolean(shortId), title: autoTitle };
      }

      // 2) 로그인 상태: 중복 이름 팝업 없이 현재 보드 세션 ID 기준 1보드 = 1항목 무중복 클라우드 자동 저장/갱신
      try {
        if (typeof this._awaitPendingLibrarySyncBeforeWrite === 'function') {
          await this._awaitPendingLibrarySyncBeforeWrite();
        }
        const targetId = this._pcAutoSavedVaultItemId ||
          ((this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.id) ? String(this._activeLoadedCloudLibraryMeta.id) : '');
        const overwriteTargetItem = (targetId && Array.isArray(this.myLibraryCache))
          ? (this.myLibraryCache.find((it) => it && String(it.id) === targetId && !this._isCloudItemTrashed(it)) || null)
          : null;

        const folderName = overwriteTargetItem
          ? String(overwriteTargetItem.folder || '')
          : ((this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.folder) ? String(this._activeLoadedCloudLibraryMeta.folder) : '');
        const finalTitle = overwriteTargetItem
          ? String(overwriteTargetItem.title || autoTitle)
          : (typeof this._getNextAvailableCloudTitle === 'function' && this._findDuplicateCloudItem(autoTitle, folderName)
            ? this._getNextAvailableCloudTitle(autoTitle, folderName)
            : autoTitle);

        const savedManifest = await this._withDetachedOneTakeSharedAudio(async () => {
          const clonedSlides = this._fastCloneSlideValue(slidesSrc);
          const effFilter = { includeProblem: true, includeGraph: true, includeInk: true, includeAudio: true };
          if (typeof this._populateSlideViewerSnapshotsForExport === 'function') {
            await this._populateSlideViewerSnapshotsForExport(clonedSlides, effFilter, false);
          }
          if (Array.isArray(clonedSlides) && typeof this._compactAudioSyncData === 'function') {
            clonedSlides.forEach((s) => {
              if (s && s.audioSyncData) s.audioSyncData = this._compactAudioSyncData(s.audioSyncData, s);
            });
          }
          const isDeck = clonedSlides.length > 1;
          const summaryText = isDeck
            ? `📄 ${clonedSlides.length}페이지 보드`
            : '📄 1페이지 보드';
          const itemId = overwriteTargetItem
            ? overwriteTargetItem.id
            : ('lib_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7));

          const histIds = new Set(
            (overwriteTargetItem && Array.isArray(overwriteTargetItem._pcShareHistoryIds))
              ? overwriteTargetItem._pcShareHistoryIds
              : []
          );
          if (overwriteTargetItem && overwriteTargetItem._tempShareId) histIds.add(String(overwriteTargetItem._tempShareId));
          if (shortId) histIds.add(String(shortId));

          const effShortId = shortId || (overwriteTargetItem && overwriteTargetItem._tempShareId) || '';
          const effExpiresAt = expiresAt || (overwriteTargetItem && Number(overwriteTargetItem._tempShareExpiresAt)) || 0;

          const itemObj = {
            id: itemId,
            title: finalTitle,
            tags: '#펜챗보드',
            folder: folderName,
            summary: summaryText,
            isPlaylist: isDeck,
            slideCount: clonedSlides.length,
            playlistSlides: clonedSlides,
            ownerUid: this.cloudUser.uid,
            ownerEmail: this.cloudUser.email || '',
            authProvider: this.cloudUser.authProvider || 'email',
            authorName: this.cloudUser.displayName || '내 보관함',
            createdAt: (overwriteTargetItem && overwriteTargetItem.createdAt) ? overwriteTargetItem.createdAt : Date.now(),
            slideData: null
          };
          if (effShortId) {
            itemObj._tempShareId = effShortId;
            itemObj._tempShareExpiresAt = effExpiresAt;
          }
          if (histIds.size > 0) {
            itemObj._pcShareHistoryIds = Array.from(histIds);
          }

          const saveRes = await this._saveLibraryItemWithVaultOrFallback(itemObj, overwriteTargetItem, null, false, '보관함 자동 저장');
          if (!saveRes || !saveRes.ok) return null;
          const manifest = saveRes.manifestItem || itemObj;
          if (effShortId) {
            manifest._tempShareId = effShortId;
            manifest._tempShareExpiresAt = effExpiresAt;
          }
          if (histIds.size > 0) {
            manifest._pcShareHistoryIds = Array.from(histIds);
          }
          return manifest;
        });

        if (savedManifest) {
          this.myLibraryCache = (this.myLibraryCache || []).filter((x) => x && String(x.id) !== String(savedManifest.id));
          this.myLibraryCache.unshift(savedManifest);
          if (typeof this._saveMyLibraryCacheForCurrentUser === 'function') {
            this._saveMyLibraryCacheForCurrentUser();
          }
          if (shortId && typeof this._persistCloudItemMetadataChange === 'function') {
            this._persistCloudItemMetadataChange(savedManifest).catch(() => { });
          }
          this._pcAutoSavedVaultItemId = String(savedManifest.id);
          this._activeLoadedCloudLibraryMeta = {
            id: savedManifest.id,
            title: savedManifest.title,
            folder: savedManifest.folder || '',
            tags: savedManifest.tags || ''
          };
          this._pcLastAutoSavedSig = this._computePenchatBoardQuickContentSig();
          if (typeof this._markWorkspaceCleanBaseline === 'function') {
            this._markWorkspaceCleanBaseline();
          }
          if (shortId) {
            this._upsertPenchatLocalSentBoard({
              shortId,
              title: savedManifest.title,
              pageCount: pageCnt,
              hasAudio,
              expiresAt,
              cloudItemId: String(savedManifest.id)
            });
          }
          if (typeof this.renderMyLibraryList === 'function') {
            this.renderMyLibraryList();
          }
          if (showToastOnDone && typeof this.showToast === 'function') {
            this.showToast(`☁️ [${savedManifest.title}] 보관함에 저장되었습니다.`);
          }
          return { savedCloud: true, itemId: savedManifest.id, title: savedManifest.title };
        }
      } catch (_) { }

      if (shortId) {
        this._upsertPenchatLocalSentBoard({
          shortId,
          title: autoTitle,
          pageCount: pageCnt,
          hasAudio,
          expiresAt,
          cloudItemId: ''
        });
      }
      return { savedCloud: false, savedLocal: Boolean(shortId), title: autoTitle };
    }

    _captureStudioBackupBeforeVaultSharedViewer() {
      if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
        this.saveCurrentSlideIntoPlaylist();
      }
      const rawSlides = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
        ? this.lessonPlaylistSlides
        : [this.serializeFullSlideState('현재 보드')];
      const activeIdx = (this.isLessonPlaylistActive && typeof this.lessonPlaylistIndex === 'number')
        ? Math.max(0, Math.min(rawSlides.length - 1, this.lessonPlaylistIndex))
        : 0;
      const savedSlideUndoMap = new Map();
      if (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides)) {
        for (let i = 0; i < this.lessonPlaylistSlides.length; i++) {
          const sl = this.lessonPlaylistSlides[i];
          if (sl && sl.slideUid && (sl._runtimeUndoStack || sl._runtimeRedoStack)) {
            savedSlideUndoMap.set(sl.slideUid, { u: sl._runtimeUndoStack, r: sl._runtimeRedoStack });
          }
        }
      }
      this._localPreviewOriginalBackup = {
        isPlaylist: Boolean(this.isLessonPlaylistActive),
        index: activeIdx,
        slides: this._fastCloneSlideValue(rawSlides),
        liveUndoStack: Array.isArray(this.undoStack) ? [...this.undoStack] : [],
        liveRedoStack: Array.isArray(this.redoStack) ? [...this.redoStack] : [],
        savedSlideUndoMap,
        hasImportedThemeCtx: Boolean(this._hasImportedSlideThemeContext),
        themeKey: this.currentThemeKey || 'white_paper',
        boardPaperType: this.boardPaperType || 'blank',
        isMonochromeMode: Boolean(this.isMonochromeMode)
      };
    }

    async openPenchatSharedBoardFromVaultByShortId(shortId, fallbackCloudItem = null) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) {
        if (fallbackCloudItem && typeof this.loadCloudItemToWorkspace === 'function') {
          await this.loadCloudItemToWorkspace(fallbackCloudItem, true);
        }
        return false;
      }
      this._markPenchatBoardRepliesSeen(sid, Date.now());
      if (fallbackCloudItem) {
        this._collectPenchatItemShareIds(fallbackCloudItem).forEach((s) => this._markPenchatBoardRepliesSeen(s, Date.now()));
      }
      const cloudModal = document.getElementById('modalCloudHub');
      if (cloudModal) {
        cloudModal.classList.remove('show');
        cloudModal.style.display = 'none';
      }
      this._captureStudioBackupBeforeVaultSharedViewer();
      this._pendingCloudVaultSharedOpen = true;
      await this.restoreFromCloudShareId(sid, false);
      const viewerOpened = Boolean(
        (typeof this._isSmartNoteViewerOverlayOpen === 'function' && this._isSmartNoteViewerOverlayOpen()) ||
        this.isStudentAudioVideoOnlyMode
      );
      if (!viewerOpened) {
        this._pendingCloudVaultSharedOpen = false;
        this._localPreviewOriginalBackup = null;
        if (fallbackCloudItem && typeof this.loadCloudItemToWorkspace === 'function') {
          this.showToast('공유 링크 기한이 만료되어 보관함 원본을 작업실로 불러왔습니다.');
          await this.loadCloudItemToWorkspace(fallbackCloudItem, true);
          return true;
        }
        this._removePenchatLocalSentBoardByShortId(sid);
        if (typeof this.renderMyLibraryList === 'function') {
          this.renderMyLibraryList();
        }
      }
      return viewerOpened;
    }

    _getActivePenchatItemShortId(item) {
      if (!item || typeof item !== 'object') return '';
      const now = Date.now();
      if (item._tempShareId && /^s[a-z0-9]{10,32}$/.test(String(item._tempShareId))) {
        const exp = Number(item._tempShareExpiresAt) || 0;
        if (exp <= 0 || exp > now) return String(item._tempShareId);
      }
      const sids = this._collectPenchatItemShareIds(item);
      return sids.length > 0 ? sids[0] : '';
    }

    async openPenchatVaultItemPrimary(item) {
      if (!item) return;
      if (typeof this.closeCloudItemSharePopover === 'function') {
        this.closeCloudItemSharePopover();
      }
      this._collectPenchatItemShareIds(item).forEach((s) => this._markPenchatBoardRepliesSeen(s, Date.now()));
      const activeSid = this._getActivePenchatItemShortId(item);
      if (activeSid) {
        await this.openPenchatSharedBoardFromVaultByShortId(activeSid, item);
        return;
      }
      const cloudModal = document.getElementById('modalCloudHub');
      if (cloudModal) {
        cloudModal.classList.remove('show');
        cloudModal.style.display = 'none';
      }
      await this.loadCloudItemToWorkspace(item, true);
    }

    async copyPenchatVaultItemShareLinkDirect(item, btnEl = null) {
      if (!item) return;
      const activeSid = this._getActivePenchatItemShortId(item);
      if (activeSid) {
        const url = `${this.getPublicShareBaseUrl()}?s=${activeSid}`;
        if (typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(url).catch(() => false);
        }
        if (item.id && typeof this._flashCloudShareBtnSuccess === 'function') {
          this._flashCloudShareBtnSuccess(item.id, '링크 복사됨');
        }
        this.showToast('✓ 공유 보드 링크가 클립보드에 복사되었습니다.', { important: true });
        return;
      }
      if (typeof this.shareCloudLibraryItemDirect === 'function' && item.id && !String(item.id).startsWith('local_')) {
        const shareUrl = await this.shareCloudLibraryItemDirect(
          item,
          btnEl,
          { includeProblem: true, includeGraph: true, includeInk: true, includeAudio: true },
          { copyClipboard: true, downloadQr: false }
        );
        if (typeof shareUrl === 'string') {
          const m = shareUrl.match(/(?:\?|&)s=(s[a-z0-9]{10,32})(?:&|$)/);
          if (m && m[1]) {
            const uploadedId = m[1];
            this._ensurePenchatBoardMetaRegisteredOnCreate(uploadedId).catch(() => { });
            const hist = new Set(Array.isArray(item._pcShareHistoryIds) ? item._pcShareHistoryIds : []);
            hist.add(uploadedId);
            item._pcShareHistoryIds = Array.from(hist);
            if (typeof this._saveMyLibraryCacheForCurrentUser === 'function') {
              this._saveMyLibraryCacheForCurrentUser();
            }
            if (typeof this._persistCloudItemMetadataChange === 'function') {
              this._persistCloudItemMetadataChange(item).catch(() => { });
            }
          }
        }
      }
    }

    _buildPenchatLocalSentBoardRowDOM(b) {
      const sid = String(b.shortId || '');
      const row = document.createElement('div');
      row.className = 'win-explorer-row is-file-row pc-local-sent-board-row';
      const fakeItem = {
        id: `local_${sid}`,
        _tempShareId: sid,
        _pcShareHistoryIds: Array.isArray(b.historyShortIds) ? b.historyShortIds : [sid]
      };
      const safeTitle = typeof this._escapeHtmlStr === 'function' ? this._escapeHtmlStr(b.title || '공유 보드') : (b.title || '공유 보드');
      const metaTag = `${Math.max(1, Number(b.pageCount) || 1)}p${b.hasAudio ? ' · 음성' : ''}`;
      row.innerHTML = `
        <div class="win-row-name-col" style="padding-left:6px;">
          <button type="button" class="btn-cloud-share-item is-link-active" title="공유 링크 즉시 복사">${this._getCloudVaultIconSvg('shareLink')}</button>
          <span class="pc-local-board-tag">이 기기</span>
          <span class="win-row-title">${safeTitle}</span>
        </div>
        <div class="win-row-act-col">
          <span class="pc-cloud-view-stat-slot" data-local-sid="${sid}">${this._getPenchatCloudRowViewBadgeHtml(fakeItem)}</span>
          <span class="win-row-byte-size">${metaTag}</span>
          <button type="button" class="btn-pc-local-remove" title="이 기기 목록에서 지우기">✕</button>
        </div>
      `;
      row.onclick = (e) => {
        if (e.target && (e.target.closest('.btn-cloud-share-item') || e.target.closest('.win-row-act-col'))) return;
        this.openPenchatSharedBoardFromVaultByShortId(sid, null);
      };
      const btnCopy = row.querySelector('.btn-cloud-share-item');
      if (btnCopy) {
        btnCopy.onclick = async (e) => {
          e.stopPropagation();
          const url = `${this.getPublicShareBaseUrl()}?s=${sid}`;
          if (typeof this._copyTextToClipboardReliable === 'function') {
            await this._copyTextToClipboardReliable(url).catch(() => false);
          }
          this.showToast('✓ 공유 링크가 복사되었습니다.', { important: true });
        };
      }
      const btnDel = row.querySelector('.btn-pc-local-remove');
      if (btnDel) {
        btnDel.onclick = (e) => {
          e.stopPropagation();
          this._removePenchatLocalSentBoardByShortId(sid);
          if (typeof this.renderMyLibraryList === 'function') this.renderMyLibraryList();
        };
      }
      return row;
    }

    _renderPenchatGuestSentBoardsVault(listEl, badgeEl) {
      const localBoards = this._loadPenchatLocalSentBoardsRaw();
      if (badgeEl) badgeEl.textContent = String(localBoards.length);
      if (!listEl) return;
      listEl.innerHTML = '';

      const banner = document.createElement('div');
      banner.className = 'pc-guest-vault-banner';
      banner.innerHTML = `
        <div class="pc-guest-vault-banner-text">
          <strong>로그인하면 100MB 클라우드 보관함에 영구 자동 저장됩니다</strong>
          <span>비로그인 상태에서는 이 기기에서 보낸 공유 보드만 만료 전까지 표시됩니다.</span>
        </div>
        <button type="button" id="btnPcGuestVaultLogin" class="pc-guest-vault-login-btn">로그인하기</button>
      `;
      listEl.appendChild(banner);
      const btnLogin = banner.querySelector('#btnPcGuestVaultLogin');
      if (btnLogin) {
        btnLogin.onclick = () => {
          if (typeof this.promptCloudLoginForLibrary === 'function') {
            this.promptCloudLoginForLibrary('로그인하면 보낸 보드가 100MB 클라우드에 자동 보관됩니다.');
          }
        };
      }

      if (!localBoards.length) {
        const empty = document.createElement('div');
        empty.className = 'cloud-empty-msg';
        empty.textContent = '아직 보낸 보드가 없습니다. [링크 복사]나 [녹화] 완료 시 이곳에 자동 기록됩니다.';
        listEl.appendChild(empty);
        return;
      }

      localBoards.forEach((b) => {
        listEl.appendChild(this._buildPenchatLocalSentBoardRowDOM(b));
      });
      this._bindPenchatCloudViewStatSlotClicks();
      this._refreshPenchatCloudLibraryViewStats(false);
    }

    _renderPenchatOrphanLocalBoardsInLoggedVault(listEl, searchQuery = '') {
      if (!listEl) return 0;
      let orphans = this._getVisibleOrphanLocalSentBoards();
      const q = String(searchQuery || '').trim().toLowerCase();
      if (q) {
        orphans = orphans.filter((b) => String(b.title || '').toLowerCase().includes(q));
      }
      if (!orphans.length) return 0;
      orphans.forEach((b) => {
        listEl.appendChild(this._buildPenchatLocalSentBoardRowDOM(b));
      });
      return orphans.length;
    }

    openCloudHubModal(options = null) {
      const res = _origOpenCloudHubModal ? _origOpenCloudHubModal.apply(this, arguments) : undefined;
      if (this._isPenchatMode) {
        setTimeout(() => this._refreshPenchatCloudLibraryViewStats(true), 60);
      }
      return res;
    }

    renderMyLibraryList() {
      const res = _origRenderMyLibraryList ? _origRenderMyLibraryList.apply(this, arguments) : undefined;
      if (this._isPenchatMode) {
        this._bindPenchatCloudViewStatSlotClicks();
        this._refreshPenchatCloudLibraryViewStats(false);
      }
      return res;
    }

    _bindPenchatCloudViewStatSlotClicks() {
      const listEl = typeof document !== 'undefined' ? document.getElementById('myLibraryList') : null;
      if (!listEl || listEl._pcStatClickBound) return;
      listEl._pcStatClickBound = true;
      listEl.addEventListener('click', async (e) => {
        const replyBadge = e.target && e.target.closest ? e.target.closest('.pc-cloud-reply-badge[data-reply-sid]') : null;
        if (replyBadge) {
          e.preventDefault();
          e.stopPropagation();
          const sid = replyBadge.getAttribute('data-reply-sid') || '';
          if (/^s[a-z0-9]{10,32}$/.test(sid)) {
            this._markPenchatBoardRepliesSeen(sid, Date.now());
            const cloudModal = document.getElementById('modalCloudHub');
            if (cloudModal) {
              cloudModal.classList.remove('show');
              cloudModal.style.display = 'none';
            }
            const itemId = replyBadge.closest('.pc-cloud-view-stat-slot')
              ? (replyBadge.closest('.pc-cloud-view-stat-slot').getAttribute('data-item-id') || '')
              : '';
            const matchedItem = (itemId && Array.isArray(this.myLibraryCache))
              ? (this.myLibraryCache.find((it) => it && String(it.id) === itemId) || null)
              : null;
            await this.openPenchatSharedBoardFromVaultByShortId(sid, matchedItem);
          }
          return;
        }

        const lockBtn = e.target && e.target.closest ? e.target.closest('.pc-cloud-lock-btn[data-lock-sid]') : null;
        if (lockBtn) {
          e.preventDefault();
          e.stopPropagation();
          const sid = lockBtn.getAttribute('data-lock-sid') || '';
          if (!/^s[a-z0-9]{10,32}$/.test(sid) || lockBtn.disabled) return;
          if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();
          const curLocked = Boolean(this._penchatBoardLockCache.get(sid));
          lockBtn.disabled = true;
          const res = await this.setPenchatBoardLockedState(sid, !curLocked);
          lockBtn.disabled = false;
          if (res && res.ok) {
            this._penchatBoardLockCache.set(sid, Boolean(res.isLocked));
            if (this._pcFinishHubState && this._pcFinishHubState.shortId === sid) {
              this._pcFinishHubState.isLocked = Boolean(res.isLocked);
              this._renderPenchatFinishHubBody();
            }
            this._refreshPenchatCloudLibraryViewStats(false);
            if (typeof this.showToast === 'function') {
              this.showToast(res.isLocked ? '🔒 보드를 열람 전용으로 잠갔습니다.' : '🔓 이제 수신자가 필기·음성을 덧붙일 수 있습니다.');
            }
          } else if (typeof this.showToast === 'function') {
            this.showToast('보드 잠금 상태를 변경하지 못했습니다. 생성자 권한을 확인해 주세요.');
          }
          return;
        }

        const badge = e.target && e.target.closest ? e.target.closest('.pc-cloud-view-badge') : null;
        if (!badge) return;
        e.stopPropagation();
        this._refreshPenchatCloudLibraryViewStats(true).then(() => {
          if (typeof this.showToast === 'function') {
            this.showToast('수신자 열람·답장 현황을 최신 상태로 새로고침했습니다.');
          }
        }).catch(() => { });
      });
    }

    _loadSeenPenchatBoardRepliesMap() {
      try {
        const raw = localStorage.getItem('pc_seen_board_replies_v1');
        const parsed = raw ? JSON.parse(raw) : null;
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch (_) {
        return {};
      }
    }

    _getSeenPenchatBoardReplyAt(shortId) {
      if (!shortId) return 0;
      const map = this._loadSeenPenchatBoardRepliesMap();
      return Math.max(0, Number(map[String(shortId)]) || 0);
    }

    _markPenchatBoardRepliesSeen(shortId, tsMs = Date.now()) {
      const sid = String(shortId || '').trim();
      if (!/^s[a-z0-9]{10,32}$/.test(sid)) return;
      try {
        const map = this._loadSeenPenchatBoardRepliesMap();
        map[sid] = Math.max(Number(map[sid]) || 0, Number(tsMs) || Date.now());
        const keys = Object.keys(map);
        if (keys.length > 250) {
          keys.sort((a, b) => (Number(map[a]) || 0) - (Number(map[b]) || 0))
            .slice(0, keys.length - 200)
            .forEach((k) => { delete map[k]; });
        }
        localStorage.setItem('pc_seen_board_replies_v1', JSON.stringify(map));
      } catch (_) { }
      this._syncPenchatUnreadReplyMenuBadge();
    }

    _syncPenchatUnreadReplyMenuBadge() {
      if (typeof document === 'undefined') return;
      if (!this._penchatShareStatsCache) return;
      const seenMap = this._loadSeenPenchatBoardRepliesMap();
      const visibleBoardSidGroups = [];

      // 1) 실제 클라우드 보관함에 살아있는 내 항목들만 집계 (휴지통 항목 제외)
      if (this.cloudUser && this.cloudUser.uid && Array.isArray(this.myLibraryCache)) {
        this.myLibraryCache.forEach((it) => {
          if (!it || (typeof this._isCloudItemTrashed === 'function' && this._isCloudItemTrashed(it))) return;
          const sids = this._collectPenchatItemShareIds(it);
          if (sids.length > 0) visibleBoardSidGroups.push(sids);
        });
      }

      // 2) 보관함 리스트에 함께 표시되는 이 기기 전송 보드(비로그인 또는 미연동 보드)만 집계 -> 보이지 않는 유령 배지 0%!
      const visibleOrphans = this._getVisibleOrphanLocalSentBoards();
      visibleOrphans.forEach((b) => {
        const sids = Array.isArray(b.historyShortIds) && b.historyShortIds.length > 0
          ? b.historyShortIds
          : [b.shortId];
        visibleBoardSidGroups.push(sids);
      });

      let unreadBoards = 0;
      visibleBoardSidGroups.forEach((sids) => {
        const hasUnread = sids.some((sid) => {
          const stat = this._penchatShareStatsCache.get(sid);
          if (!stat) return false;
          const repCnt = Math.max(Number(stat.replies) || 0, Math.max(0, (Number(stat.latestClipSeq) || 1) - 1));
          return repCnt > 0 && Number(stat.lastRepliedAt) > (Number(seenMap[sid]) || 0);
        });
        if (hasUnread) unreadBoards += 1;
      });

      const dotMenu = document.getElementById('dotPcMenuUnreadReply');
      if (dotMenu) {
        dotMenu.style.display = unreadBoards > 0 ? 'inline-block' : 'none';
      }
      const badgeCloud = document.getElementById('badgePcMenuUnreadReply');
      if (badgeCloud) {
        badgeCloud.style.display = unreadBoards > 0 ? 'inline-flex' : 'none';
        badgeCloud.textContent = `🔔 답장 ${unreadBoards}`;
      }
    }

    _schedulePenchatBootUnreadReplyCheck() {
      if (typeof window === 'undefined' || typeof fetch !== 'function') return;
      if (window.location && !/^https?:$/i.test(window.location.protocol)) return;
      setTimeout(async () => {
        try {
          if (!this._penchatShareStatsCache) this._penchatShareStatsCache = new Map();
          const sids = new Set();
          if (this.cloudUser && this.cloudUser.uid && Array.isArray(this.myLibraryCache)) {
            this.myLibraryCache.forEach((it) => {
              if (!it || (typeof this._isCloudItemTrashed === 'function' && this._isCloudItemTrashed(it))) return;
              this._collectPenchatItemShareIds(it).forEach((s) => sids.add(s));
            });
          }
          this._getVisibleOrphanLocalSentBoards()
            .slice(0, 15)
            .forEach((b) => {
              if (b && /^s[a-z0-9]{10,32}$/.test(String(b.shortId || ''))) sids.add(String(b.shortId));
            });
          const targetArr = Array.from(sids).slice(0, 20);
          if (!targetArr.length) {
            this._syncPenchatUnreadReplyMenuBadge();
            return;
          }
          await Promise.all(targetArr.map(async (sid) => {
            const r = await fetch(`${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(sid)}.json`, { cache: 'no-store' }).catch(() => null);
            if (r && r.ok) {
              const data = await r.json().catch(() => null);
              if (data) {
                this._penchatShareStatsCache.set(sid, {
                  views: Math.max(0, Number(data.views) || 0),
                  plays: Math.max(0, Number(data.plays) || 0),
                  lastViewedAt: Math.max(0, Number(data.lastViewedAt) || 0),
                  replies: Math.max(0, Number(data.replies) || 0),
                  latestClipSeq: Math.max(1, Number(data.latestClipSeq) || 1),
                  lastRepliedAt: Math.max(0, Number(data.lastRepliedAt) || 0),
                  lastReplyAuthor: String(data.lastReplyAuthor || '').trim(),
                  fetchedAt: Date.now()
                });
              }
            }
          }));
          this._syncPenchatUnreadReplyMenuBadge();
        } catch (_) { }
      }, 2200);
    }

    async togglePenchatViewerOwnerBoardLock() {
      const pkg = this._viewerPkg;
      const sid = this._resolvePenchatViewerBoardShortId(pkg);
      if (!pkg || !sid || this._pcTogglingViewerLock) return;
      const curLocked = Boolean(pkg._penchatBoardMeta && pkg._penchatBoardMeta.isLocked);
      this._pcTogglingViewerLock = true;
      this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
      try {
        const res = await this.setPenchatBoardLockedState(sid, !curLocked);
        if (res && res.ok) {
          if (!pkg._penchatBoardMeta) pkg._penchatBoardMeta = {};
          pkg._penchatBoardMeta.isLocked = Boolean(res.isLocked);
          if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();
          this._penchatBoardLockCache.set(sid, Boolean(res.isLocked));
          if (this._pcFinishHubState && this._pcFinishHubState.shortId === sid) {
            this._pcFinishHubState.isLocked = Boolean(res.isLocked);
            this._renderPenchatFinishHubBody();
          }
          this._showPenchatViewerActionToast({
            text: res.isLocked ? '🔒 열람 전용 보드로 잠갔습니다 (합의본 PDF 저장 가능)' : '🔓 이제 누구나 필기·음성을 덧붙일 수 있습니다'
          });
        } else {
          this._showPenchatViewerActionToast({ text: '보드 잠금 변경 권한을 확인하지 못했습니다' });
        }
      } finally {
        this._pcTogglingViewerLock = false;
        this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
      }
    }

    async exportPenchatViewerMergedPdf() {
      const pkg = this._viewerPkg;
      if (!pkg || !Array.isArray(pkg.playlistSlides) || this._pcExportingViewerMergedPdf) return false;
      this._pcExportingViewerMergedPdf = true;
      this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
      try {
        this._ensurePenchatViewerPkgClipModel(pkg);
        this._restoreViewerPkgBaselineAfterClipReplay(pkg);
        if (typeof this._restoreDeduplicatedSlideSnapshots === 'function') {
          this._restoreDeduplicatedSlideSnapshots(pkg);
        }
        const clips = Array.isArray(pkg._penchatBoardClips) ? pkg._penchatBoardClips : [];

        // 배경 편집 스튜디오 캔버스를 오염시키지 않도록 복제 슬라이드 배열에 누적 클립(2..N) 벡터 필기를 병합
        const mergedSlides = pkg.playlistSlides.map((sl, sIdx) => {
          if (!sl) return sl;
          const bk = pkg._pcOriginSlidesBackup && pkg._pcOriginSlidesBackup[sIdx];
          let hObj = {};
          const baseJson = bk ? bk.historyJson : sl.historyJson;
          if (baseJson) {
            try { hObj = JSON.parse(typeof baseJson === 'string' ? baseJson : JSON.stringify(baseJson)); } catch (_) { hObj = {}; }
          }
          const originVis = !clips[0] || clips[0].visible !== false;
          const mergedStrokes = Array.isArray(hObj.inkStrokes)
            ? (originVis ? [...hObj.inkStrokes] : hObj.inkStrokes.filter((st) => st && (st.isProblemStamp || st.isGraphStamp)))
            : [];
          for (let cIdx = 0; cIdx < clips.length; cIdx++) {
            const c = clips[cIdx];
            if (!c || c.isOrigin || c.visible === false || !(Number(c.clipSeq) >= 2) || !Array.isArray(c.strokes)) continue;
            for (let k = 0; k < c.strokes.length; k++) {
              const ns = c.strokes[k];
              if (!ns || Number(ns.slideIdx) !== sIdx) continue;
              const conv = this._convertNormClipStrokeToSlideNative(sl, ns, true, false);
              if (conv) mergedStrokes.push(conv);
            }
          }
          hObj.inkStrokes = mergedStrokes;
          return {
            ...sl,
            historyJson: JSON.stringify(hObj),
            viewerSnapshotDataUrl: '',
            _viewerBlobUrl: ''
          };
        });

        const mergedPkg = {
          ...pkg,
          playlistSlides: mergedSlides,
          exportFilter: {
            includeProblem: true,
            includeGraph: true,
            includeInk: true,
            includeAudio: false
          }
        };

        let ok = false;
        if (typeof this.downloadViewerSlidesAsSinglePdf === 'function') {
          ok = Boolean(await this.downloadViewerSlidesAsSinglePdf(mergedPkg));
        } else if (typeof this.downloadExportImages === 'function') {
          ok = Boolean(await this.downloadExportImages('all', mergedPkg.exportFilter));
        }
        if (ok) {
          this._showPenchatViewerActionToast({ text: '✓ 누적 필기가 합쳐진 최종 합의본 PDF를 저장했습니다' });
        }
        return ok;
      } finally {
        this._pcExportingViewerMergedPdf = false;
        this._syncPenchatViewerDietChrome(pkg, this._viewerSlideIdx || 0);
      }
    }

    async togglePenchatBoardLockFromHub(shortId) {
      const st = this._pcFinishHubState;
      const sid = String(shortId || (st && st.shortId) || '').trim();
      if (!st || !/^s[a-z0-9]{10,32}$/.test(sid) || st.isTogglingLock) return;
      st.isTogglingLock = true;
      this._renderPenchatFinishHubBody();
      try {
        const nextLocked = !st.isLocked;
        const res = await this.setPenchatBoardLockedState(sid, nextLocked);
        if (res && res.ok) {
          st.isLocked = Boolean(res.isLocked);
          if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();
          this._penchatBoardLockCache.set(sid, st.isLocked);
          this.showToast(
            st.isLocked
              ? '🔒 보드를 열람 전용으로 잠갔습니다 (더 이상 덧붙일 수 없음)'
              : '🔓 이제 링크를 받은 상대방이 필기·음성을 덧붙일 수 있습니다'
          );
        } else {
          this.showToast('잠금 상태를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        }
      } finally {
        if (this._pcFinishHubState) {
          this._pcFinishHubState.isTogglingLock = false;
          this._renderPenchatFinishHubBody();
        }
      }
    }

    _collectPenchatItemShareIds(item) {
      if (!item || typeof item !== 'object') return [];
      const set = new Set();
      const addIfValid = (sid) => {
        const s = String(sid || '').trim();
        if (/^s[a-z0-9]{10,32}$/.test(s)) set.add(s);
      };
      addIfValid(item._tempShareId);
      addIfValid(item.linkedShareId);
      addIfValid(item._penchatQuickShareId);
      if (Array.isArray(item._pcShareHistoryIds)) {
        item._pcShareHistoryIds.forEach(addIfValid);
      }
      if (item._shareLinksMap && typeof item._shareLinksMap === 'object') {
        Object.values(item._shareLinksMap).forEach((ent) => {
          if (!ent || typeof ent !== 'object') return;
          addIfValid(ent.shortId);
          addIfValid(ent.permShortId);
        });
      }
      return Array.from(set);
    }

    _formatPenchatRelativeTimeKo(tsMs) {
      const ms = Number(tsMs) || 0;
      if (ms <= 0) return '';
      const diff = Math.max(0, Date.now() - ms);
      if (diff < 60 * 1000) return '방금 전';
      if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)}분 전`;
      if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / 3600000)}시간 전`;
      if (diff < 7 * 24 * 60 * 60 * 1000) return `${Math.floor(diff / 86400000)}일 전`;
      const d = new Date(ms);
      return `${d.getMonth() + 1}/${d.getDate()}`;
    }

    _formatPenchatExactDateTimeKo(tsMs) {
      const ms = Number(tsMs) || 0;
      if (ms <= 0) return '';
      const d = new Date(ms);
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    _getPenchatCloudRowViewBadgeHtml(item) {
      const sids = this._collectPenchatItemShareIds(item);
      if (!sids.length) return '';
      if (!this._penchatShareStatsCache) this._penchatShareStatsCache = new Map();
      if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();

      let totalViews = 0;
      let totalPlays = 0;
      let totalReplies = 0;
      let latestAt = 0;
      let latestReplyAt = 0;
      let latestReplySid = sids[0];
      let latestReplyAuthor = '';
      let allFetched = true;

      for (let i = 0; i < sids.length; i++) {
        const sid = sids[i];
        const entry = this._penchatShareStatsCache.get(sid);
        if (!entry) {
          allFetched = false;
          continue;
        }
        totalViews += Math.max(0, Number(entry.views) || 0);
        totalPlays += Math.max(0, Number(entry.plays) || 0);
        const repCnt = Math.max(Number(entry.replies) || 0, Math.max(0, (Number(entry.latestClipSeq) || 1) - 1));
        totalReplies += repCnt;
        if (Number(entry.lastViewedAt) > latestAt) {
          latestAt = Number(entry.lastViewedAt);
        }
        if (repCnt > 0 && Number(entry.lastRepliedAt) >= latestReplyAt) {
          latestReplyAt = Number(entry.lastRepliedAt) || 1;
          latestReplySid = sid;
          if (entry.lastReplyAuthor) latestReplyAuthor = String(entry.lastReplyAuthor);
        }
      }

      const primarySid = sids[0];
      const isLocked = Boolean(this._penchatBoardLockCache.get(primarySid));
      const lockChipHtml = `<button type="button" class="pc-cloud-lock-btn${isLocked ? ' is-locked' : ''}" data-lock-sid="${primarySid}" title="${isLocked ? '열람 전용 잠김 (클릭하여 덧붙이기 허용)' : '덧붙이기 허용 중 (클릭하여 보드 잠금)'}">${isLocked ? '🔒 잠김' : '🔓 허용'}</button>`;

      let replyChipHtml = '';
      if (totalReplies > 0) {
        const seenAt = this._getSeenPenchatBoardReplyAt(latestReplySid);
        const isUnread = latestReplyAt > seenAt;
        const whoTip = latestReplyAuthor ? ` · 최근: ${latestReplyAuthor}` : '';
        const relRep = this._formatPenchatRelativeTimeKo(latestReplyAt);
        replyChipHtml = `<button type="button" class="pc-cloud-reply-badge ${isUnread ? 'is-unread-reply' : 'is-read-reply'}" data-reply-sid="${latestReplySid}" title="덧붙여진 답장 ${totalReplies}건${whoTip}${relRep ? ' (' + relRep + ')' : ''} — 클릭하여 협업 보드 바로 열기">${isUnread ? `🔔 새 답장 ${totalReplies}` : `💬 답장 ${totalReplies}`}</button>`;
      }

      const eyeSvg = '<svg width="11.5" height="11.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>';

      let viewChipHtml = '';
      if (totalViews > 0) {
        const rel = this._formatPenchatRelativeTimeKo(latestAt);
        const exact = this._formatPenchatExactDateTimeKo(latestAt);
        const parts = [`열람 ${totalViews}회`];
        if (totalPlays > 0) parts.push(`재생 ${totalPlays}회`);
        if (rel) parts.push(rel);
        const tip = `수신자 열람 ${totalViews}회${totalPlays > 0 ? ` · 음성 재생 ${totalPlays}회` : ''}${exact ? ` · 최근 열람 ${exact}` : ''} (클릭하여 새로고침)`;
        viewChipHtml = `<span class="pc-cloud-view-badge is-viewed" title="${tip}">${eyeSvg}<span>${parts.join(' · ')}</span></span>`;
      } else if (!allFetched) {
        viewChipHtml = `<span class="pc-cloud-view-badge is-loading" title="열람 현황 확인 중..."><span>확인 중</span></span>`;
      } else {
        viewChipHtml = `<span class="pc-cloud-view-badge is-unread" title="아직 수신자가 공유 링크를 열지 않았습니다 (클릭하여 새로고침)">${eyeSvg}<span>미열람</span></span>`;
      }

      return `${replyChipHtml}${viewChipHtml}${lockChipHtml}`;
    }

    async _refreshPenchatCloudLibraryViewStats(force = false) {
      if (typeof document === 'undefined' || typeof fetch !== 'function') return;
      if (typeof window !== 'undefined' && window.location && !/^https?:$/i.test(window.location.protocol)) return;
      const listEl = document.getElementById('myLibraryList');
      if (!listEl) return;
      const slots = Array.from(listEl.querySelectorAll('.pc-cloud-view-stat-slot[data-item-id], .pc-cloud-view-stat-slot[data-local-sid]'));
      if (!slots.length) return;

      if (!this._penchatShareStatsCache) this._penchatShareStatsCache = new Map();
      if (!this._penchatBoardLockCache) this._penchatBoardLockCache = new Map();
      const cacheMap = new Map();
      (Array.isArray(this.myLibraryCache) ? this.myLibraryCache : []).forEach((it) => {
        if (it && it.id) cacheMap.set(String(it.id), it);
      });

      const resolveSlotItem = (slotEl) => {
        const localSid = slotEl.getAttribute('data-local-sid') || '';
        if (localSid) return { id: `local_${localSid}`, _tempShareId: localSid };
        const itemId = slotEl.getAttribute('data-item-id') || '';
        return cacheMap.get(itemId) || null;
      };

      const now = Date.now();
      const ttlMs = force ? 0 : 12000;
      const pendingSids = new Set();

      slots.forEach((slotEl) => {
        const item = resolveSlotItem(slotEl);
        if (!item) return;
        const sids = this._collectPenchatItemShareIds(item);
        sids.forEach((sid) => {
          const cached = this._penchatShareStatsCache.get(sid);
          if (!cached || (now - (cached.fetchedAt || 0)) >= ttlMs) {
            pendingSids.add(sid);
          }
        });
      });

      if (pendingSids.size > 0) {
        const sidsArr = Array.from(pendingSids);
        const BATCH = 10;
        for (let i = 0; i < sidsArr.length; i += BATCH) {
          const chunk = sidsArr.slice(i, i + BATCH);
          await Promise.all(chunk.map(async (sid) => {
            const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
            const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) { } }, 4000) : null;
            try {
              const [r, meta] = await Promise.all([
                fetch(
                  `${PENCHAT_RTDB_BASE_URL}/share_stats/${encodeURIComponent(sid)}.json`,
                  ctrl ? { signal: ctrl.signal, cache: 'no-store' } : { cache: 'no-store' }
                ),
                this.fetchPenchatBoardMeta(sid).catch(() => null)
              ]);
              if (meta) {
                this._penchatBoardLockCache.set(sid, Boolean(meta.isLocked));
              }
              if (r && r.ok) {
                const data = await r.json();
                this._penchatShareStatsCache.set(sid, {
                  views: Math.max(0, Number(data && data.views) || 0),
                  plays: Math.max(0, Number(data && data.plays) || 0),
                  lastViewedAt: Math.max(0, Number(data && data.lastViewedAt) || 0),
                  replies: Math.max(0, Number(data && data.replies) || 0),
                  latestClipSeq: Math.max(1, Number(data && data.latestClipSeq) || 1),
                  lastRepliedAt: Math.max(0, Number(data && data.lastRepliedAt) || 0),
                  lastReplyAuthor: String((data && data.lastReplyAuthor) || '').trim(),
                  fetchedAt: Date.now()
                });
              } else {
                this._penchatShareStatsCache.set(sid, {
                  views: 0, plays: 0, lastViewedAt: 0, replies: 0, latestClipSeq: 1, lastRepliedAt: 0, lastReplyAuthor: '',
                  fetchedAt: Date.now()
                });
              }
            } catch (_) {
              if (!this._penchatShareStatsCache.has(sid)) {
                this._penchatShareStatsCache.set(sid, {
                  views: 0, plays: 0, lastViewedAt: 0, replies: 0, latestClipSeq: 1, lastRepliedAt: 0, lastReplyAuthor: '',
                  fetchedAt: Date.now()
                });
              }
            } finally {
              if (timer) clearTimeout(timer);
            }
          }));
        }
      }

      // 리스트 스크롤·선택 상태를 흔들지 않고 배지 슬롯만 제자리 갱신
      const liveSlots = listEl.querySelectorAll('.pc-cloud-view-stat-slot[data-item-id], .pc-cloud-view-stat-slot[data-local-sid]');
      liveSlots.forEach((slotEl) => {
        const item = resolveSlotItem(slotEl);
        if (!item) return;
        const nextHtml = this._getPenchatCloudRowViewBadgeHtml(item);
        if (slotEl.innerHTML !== nextHtml) {
          slotEl.innerHTML = nextHtml;
        }
      });
      this._syncPenchatUnreadReplyMenuBadge();
    }

    async triggerPenchatNativeShare(url) {
      if (!url) return;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Penchat 설명 노트', url });
          return;
        } catch (_) { }
      }
      if (typeof this._copyTextToClipboardReliable === 'function') {
        await this._copyTextToClipboardReliable(url).catch(() => false);
      }
      this.showToast('공유 링크가 복사되었습니다. 메신저나 문서에 붙여넣으세요.', { important: true });
    }

    // =========================================================================
    // 5. 상단 3단 크롬 UI · 실시간 시각적 썸네일 바 · 캔버스 스와이프 동기화
    // =========================================================================
    syncLessonPlaylistNavBarUI() {
      const res = _origSyncPlaylistNavUI.apply(this, arguments);
      if (this._isPenchatMode) {
        this.refreshPenchatThumbnails();
        this.syncPenchatEmptyGuideUI();
      }
      return res;
    }

    syncAudioRecordUI() {
      const res = _origSyncAudioRecUI.apply(this, arguments);
      if (this._isPenchatMode) {
        this.syncPenchatTopBarState();
      }
      return res;
    }

    _refreshLiveStatusPillDOM() {
      const res = _origRefreshLivePillDOM.apply(this, arguments);
      if (this._isPenchatMode) {
        this.syncPenchatTopBarState();
      }
      return res;
    }

    syncPenchatTopBarState() {
      document.body.classList.toggle('pc-is-recording', Boolean(this.isAudioRecording));
      document.body.classList.toggle('pc-is-rec-paused', Boolean(this.isAudioRecording && this.isAudioRecordPaused));
      document.body.classList.toggle('pc-is-live', Boolean(this.isLiveBroadcasting));

      const pauseIco = document.getElementById('icoPcRecPause');
      if (pauseIco) {
        pauseIco.innerHTML = (this.isAudioRecording && this.isAudioRecordPaused)
          ? '<polygon points="6 4 20 12 6 20 6 4"/>'
          : '<rect x="5" y="4" width="4.5" height="16" rx="1.2"/><rect x="14.5" y="4" width="4.5" height="16" rx="1.2"/>';
      }

      const liveLbl = document.getElementById('lblPcLiveStatus');
      if (liveLbl && this.isLiveBroadcasting) {
        if (this._liveIsRtdbReconnecting) {
          liveLbl.textContent = '재연결 중...';
        } else {
          const vc = Number(this._liveViewerCount) || 0;
          const baseTxt = vc > 0 ? `LIVE · ${vc}명` : 'LIVE · 대기중';
          if (this._liveRoomTier === 'free' && this._liveExpireAtMs > 0 && typeof this._getLiveServerNowMs === 'function') {
            const remMs = Math.max(0, this._liveExpireAtMs - this._getLiveServerNowMs());
            const remStr = typeof this.formatAudioTimeMmSs === 'function'
              ? this.formatAudioTimeMmSs(remMs)
              : `${Math.ceil(remMs / 60000)}분`;
            liveLbl.textContent = `${baseTxt} · ${remStr}`;
          } else {
            liveLbl.textContent = vc > 0 ? `LIVE · ${vc}명 시청` : 'LIVE · 대기중';
          }
        }
      }

      const origUndo = document.getElementById('btnUndo');
      const origRedo = document.getElementById('btnRedo');
      const undoDisabled = Boolean(origUndo && origUndo.disabled);
      const redoDisabled = Boolean(origRedo && origRedo.disabled);
      ['btnPcUndo', 'btnPillUndo', 'btnInkBarUndo'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = undoDisabled;
      });
      ['btnPcRedo', 'btnPillRedo', 'btnInkBarRedo'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = redoDisabled;
      });
    }

    dismissPenchatEmptyGuide() {
      if (this._penchatBlankBoardStarted) return false;
      const guide = document.getElementById('penchatEmptyGuide');
      if (!guide || guide.classList.contains('is-hidden')) return false;
      this._penchatBlankBoardStarted = true;
      this.syncPenchatEmptyGuideUI();
      return true;
    }

    syncPenchatEmptyGuideUI() {
      const guide = document.getElementById('penchatEmptyGuide');
      if (!guide) return;
      const slideCnt = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
        ? this.lessonPlaylistSlides.length
        : 1;
      const hasContent = Boolean(
        this._penchatBlankBoardStarted ||
        slideCnt > 1 ||
        this.pdfPageBoardData ||
        (Array.isArray(this.inkStrokes) && this.inkStrokes.length > 0) ||
        (Array.isArray(this.boardStickers) && this.boardStickers.length > 0) ||
        (Array.isArray(this.graphs) && this.graphs.length > 0) ||
        this.isAudioRecording ||
        this.isLiveBroadcasting
      );
      const wasHidden = guide.classList.contains('is-hidden');
      guide.classList.toggle('is-hidden', hasContent);
      if (document.body) {
        document.body.classList.toggle('pc-empty-board-idle', !hasContent);
      }
      if (wasHidden !== hasContent && typeof this.render === 'function') {
        this.render();
      }
    }

    refreshPenchatThumbnails() {
      const bar = document.getElementById('penchatThumbBar');
      const counterEl = document.getElementById('lblPcPageCounter');
      if (!bar) return;

      const slides = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 0)
        ? this.lessonPlaylistSlides
        : [null];
      const curIdx = (this.isLessonPlaylistActive && typeof this.lessonPlaylistIndex === 'number')
        ? Math.max(0, Math.min(slides.length - 1, this.lessonPlaylistIndex))
        : 0;

      if (counterEl) {
        counterEl.textContent = `${curIdx + 1} / ${slides.length}`;
      }
      this.syncPenchatMorePopoverUI();

      // 2페이지 이상이면 자동으로 썸네일 바 오픈 (사용자가 수동으로 접은 경우 존중)
      const shouldOpen = (this._penchatManualThumbPref !== null)
        ? this._penchatManualThumbPref
        : (slides.length >= 2);
      const wasOpen = document.body.classList.contains('pc-thumbs-open');
      if (wasOpen !== shouldOpen) {
        document.body.classList.toggle('pc-thumbs-open', shouldOpen);
        requestAnimationFrame(() => this._relayoutCanvasForPenchatChrome());
      }

      bar.innerHTML = '';
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      slides.forEach((sl, idx) => {
        const card = document.createElement('div');
        card.className = 'pc-thumb-card' + (idx === curIdx ? ' active' : '');
        card.dataset.pcSlideIdx = String(idx);
        card.onclick = () => {
          if (!this.isLessonPlaylistActive || idx === this.lessonPlaylistIndex) return;
          this.jumpToPlaylistSlide(idx);
        };

        const cv = document.createElement('canvas');
        cv.className = 'pc-thumb-canvas';
        cv.width = Math.round(66 * dpr);
        cv.height = Math.round(46 * dpr);
        cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);

        const num = document.createElement('span');
        num.className = 'pc-thumb-num';
        num.textContent = String(idx + 1);

        card.appendChild(cv);
        card.appendChild(num);
        bar.appendChild(card);

        this._drawPenchatSlideMiniPreview(cv, sl, idx === curIdx);

        if (idx === curIdx) {
          requestAnimationFrame(() => {
            try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) { }
          });
        }
      });

      const isTouchCoarse = Boolean(
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(hover: none) and (pointer: coarse)').matches
      );

      if (isTouchCoarse) {
        const addQuickBtn = document.createElement('button');
        addQuickBtn.type = 'button';
        addQuickBtn.className = 'pc-thumb-add-btn';
        addQuickBtn.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span>촬영</span>';
        addQuickBtn.title = '카메라로 촬영하여 새 페이지 추가';
        addQuickBtn.onclick = () => this.triggerPenchatCameraCapture();
        bar.appendChild(addQuickBtn);
      }

      const addBlankBtn = document.createElement('button');
      addBlankBtn.type = 'button';
      addBlankBtn.className = 'pc-thumb-add-btn';
      addBlankBtn.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span>추가</span>';
      addBlankBtn.title = '빈 필기 페이지 추가';
      addBlankBtn.onclick = () => {
        this._closeAllPenchatPopovers();
        if (typeof this.appendBlankCanvasToPlaylist === 'function') {
          this.appendBlankCanvasToPlaylist();
          this._penchatManualThumbPref = null;
          this.refreshPenchatThumbnails();
        }
      };
      bar.appendChild(addBlankBtn);
    }

    _drawPenchatSlideMiniPreview(miniCv, slideObj, isCurrentLiveSlide) {
      const ctx = miniCv.getContext('2d');
      const W = 66, H = 46;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      const pbd = isCurrentLiveSlide
        ? this.pdfPageBoardData
        : (slideObj && (slideObj.pdfPageBoardData || (slideObj.suspendedPdfBoardState && slideObj.suspendedPdfBoardState.pdfPageBoardData)));

      let paperRect = null;
      const drawContainedSource = (srcEl, sw, sh) => {
        if (!srcEl || sw <= 0 || sh <= 0) return;
        const scale = Math.min((W - 4) / sw, (H - 4) / sh);
        const dw = sw * scale;
        const dh = sh * scale;
        const dx = (W - dw) / 2;
        const dy = (H - dh) / 2;
        paperRect = { x: dx, y: dy, w: dw, h: dh };
        ctx.fillStyle = '#e7e7e9';
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(srcEl, dx, dy, dw, dh);
      };

      if (pbd) {
        let srcCv = pbd.canvas;
        if (!srcCv && typeof this._getPdfPageCanvasFromCache === 'function') {
          srcCv = this._getPdfPageCanvasFromCache(pbd.pageNum, pbd.dataUrl || '', pbd.pdfDocUid || '', pbd.pdfSourcePageNum || pbd.pageNum || 1);
        }
        if (srcCv && srcCv.width > 0 && srcCv.height > 0) {
          drawContainedSource(srcCv, srcCv.width, srcCv.height);
        } else if (pbd.dataUrl) {
          if (!this._pcThumbImgCache) this._pcThumbImgCache = new Map();
          const key = pbd.dataUrl.slice(0, 64) + '_' + pbd.dataUrl.length;
          const cached = this._pcThumbImgCache.get(key);
          if (cached && cached.complete && cached.naturalWidth > 0) {
            drawContainedSource(cached, cached.naturalWidth, cached.naturalHeight);
          } else if (!cached) {
            const im = new Image();
            this._pcThumbImgCache.set(key, im);
            im.onload = () => this.refreshPenchatThumbnails();
            im.src = pbd.dataUrl;
          }
        } else {
          const asp = (pbd.aspect > 0) ? pbd.aspect : ((pbd.mathW > 0 && pbd.mathH > 0) ? (pbd.mathH / pbd.mathW) : 1.414);
          const scale = Math.min((W - 4) / 100, (H - 4) / (100 * asp));
          const dw = 100 * scale;
          const dh = 100 * asp * scale;
          paperRect = { x: (W - dw) / 2, y: (H - dh) / 2, w: dw, h: dh };
          ctx.fillStyle = '#e7e7e9';
          ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(paperRect.x, paperRect.y, paperRect.w, paperRect.h);
          ctx.fillStyle = '#d4d4d8';
          ctx.fillRect(paperRect.x + 4, paperRect.y + 5, Math.max(6, paperRect.w - 10), 2.5);
          ctx.fillRect(paperRect.x + 4, paperRect.y + 10, Math.max(6, paperRect.w - 8), 2);
          ctx.fillRect(paperRect.x + 4, paperRect.y + 15, Math.max(6, paperRect.w - 13), 2);
        }
      }

      // 필기 획 미니 투영 (문서/사진 수학 좌표계 & 백지 보드 좌표계 모두 비율 왜곡 0% 정밀 매핑)
      let strokes = null;
      if (isCurrentLiveSlide) {
        strokes = this.inkStrokes;
      } else if (slideObj && Array.isArray(slideObj.inkStrokes)) {
        strokes = slideObj.inkStrokes;
      } else if (slideObj && slideObj.historyJson) {
        try {
          const h = typeof slideObj.historyJson === 'string' ? JSON.parse(slideObj.historyJson) : slideObj.historyJson;
          if (h && Array.isArray(h.inkStrokes)) strokes = h.inkStrokes;
        } catch (_) { }
      }

      if (Array.isArray(strokes) && strokes.length > 0) {
        const refW = Math.max(240, this.screenWidth || window.innerWidth || 1024);
        const refH = Math.max(180, this.screenHeight || 720);
        const hasMathPaper = Boolean(pbd && pbd.mathW > 0 && pbd.mathH > 0 && paperRect && paperRect.w > 2 && paperRect.h > 2);
        const cx = hasMathPaper ? (pbd.centerX || 0) : 0;
        const cy = hasMathPaper ? (pbd.centerY || 0) : 0;
        const leftMX = hasMathPaper ? (cx - pbd.mathW / 2) : 0;
        const topMY = hasMathPaper ? (cy + pbd.mathH / 2) : 0;

        ctx.save();
        for (let i = 0; i < strokes.length; i++) {
          const st = strokes[i];
          if (!st || !Array.isArray(st.points) || st.points.length < 2) continue;
          ctx.beginPath();
          ctx.strokeStyle = st.color || '#dc2626';
          ctx.globalAlpha = st.isHighlighter ? 0.35 : 0.92;
          ctx.lineWidth = st.isHighlighter ? 3.0 : 1.35;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let k = 0; k < st.points.length; k++) {
            const pt = st.points[k];
            let tx, ty;
            if (st.target === 'graph' && hasMathPaper) {
              tx = paperRect.x + ((pt.x - leftMX) / pbd.mathW) * paperRect.w;
              ty = paperRect.y + ((topMY - pt.y) / pbd.mathH) * paperRect.h;
            } else if (st.target === 'graph' && typeof this.mathToScreen === 'function') {
              const sp = this.mathToScreen(pt.x, pt.y);
              tx = (sp.x / refW) * W;
              ty = (sp.y / refH) * H;
            } else {
              tx = (pt.x / refW) * W;
              ty = (pt.y / refH) * H;
            }
            if (k === 0) ctx.moveTo(tx, ty);
            else ctx.lineTo(tx, ty);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    showPenchatInstantLinkBanner({
      mode,
      url = '',
      shortId = '',
      title = '',
      subMeta = '',
      hasAudio = null,
      resetSession = false,
      preserveChecks = false
    } = {}) {
      const banner = document.getElementById('penchatInstantLinkBanner');
      if (!banner) return;

      const prev = this._pcFinishHubState;
      const keepChecks = Boolean(preserveChecks && prev && !resetSession);
      const inferredAudio = (typeof hasAudio === 'boolean')
        ? hasAudio
        : (mode === 'recorded' || mode === 'recorded_no_link' || Boolean(keepChecks && prev.hasAudio));

      this._pcFinishHubState = {
        mode: mode || 'static',
        url: url || '',
        shortId: shortId || (keepChecks ? (prev.shortId || '') : ''),
        title: title || '공유 링크가 복사되었습니다',
        subMeta: subMeta || url || '',
        hasAudio: inferredAudio,
        collapsed: false,
        cloudDrawerOpen: keepChecks ? Boolean(prev.cloudDrawerOpen) : false,
        cloudDraftTitle: keepChecks ? String(prev.cloudDraftTitle || '') : '',
        isIssuingLink: false,
        isSavingCloud: false,
        isSavingLocal: false,
        isSavingPdf: false,
        doneRecopy: keepChecks ? Boolean(prev.doneRecopy) : false,
        donePreview: keepChecks ? Boolean(prev.donePreview) : false,
        doneCloud: keepChecks ? Boolean(prev.doneCloud) : false,
        doneLocal: keepChecks ? Boolean(prev.doneLocal) : false,
        donePdf: keepChecks ? Boolean(prev.donePdf) : false,
        savedCloudItemId: keepChecks ? String(prev.savedCloudItemId || '') : '',
        isLocked: keepChecks ? Boolean(prev.isLocked) : false,
        isTogglingLock: false
      };

      const activeHubSid = this._pcFinishHubState.shortId;
      if (activeHubSid && /^s[a-z0-9]{10,32}$/.test(activeHubSid)) {
        if (this._penchatBoardLockCache && this._penchatBoardLockCache.has(activeHubSid)) {
          this._pcFinishHubState.isLocked = Boolean(this._penchatBoardLockCache.get(activeHubSid));
        } else {
          this.fetchPenchatBoardMeta(activeHubSid).then((m) => {
            if (m && this._pcFinishHubState && this._pcFinishHubState.shortId === activeHubSid) {
              this._pcFinishHubState.isLocked = Boolean(m.isLocked);
              this._renderPenchatFinishHubBody();
            }
          }).catch(() => { });
        }
      }

      this._renderPenchatFinishHubBody();
      banner.classList.add('show');
      requestAnimationFrame(() => this._clampPenchatFinishHubPos());
    }

    togglePenchatFinishHubCollapse(forceCollapsed = null) {
      if (!this._pcFinishHubState) return;
      const next = (typeof forceCollapsed === 'boolean')
        ? forceCollapsed
        : !this._pcFinishHubState.collapsed;
      this._pcFinishHubState.collapsed = next;
      this._renderPenchatFinishHubBody();
      requestAnimationFrame(() => this._clampPenchatFinishHubPos());
    }

    _getDefaultPenchatFinishCloudTitle() {
      const loadedTitle = (this._activeLoadedCloudLibraryMeta && this._activeLoadedCloudLibraryMeta.title)
        ? String(this._activeLoadedCloudLibraryMeta.title).trim()
        : '';
      if (loadedTitle) return loadedTitle;
      if (typeof this._resolveNextAutoCloudDateTimeTitle === 'function') {
        return this._resolveNextAutoCloudDateTimeTitle('');
      }
      if (typeof this._buildAutoDateTimeTitle === 'function') {
        return this._buildAutoDateTimeTitle();
      }
      return '설명 노트';
    }

    async confirmPenchatFinishHubCloudSave(rawTitle = '') {
      if (!this._pcFinishHubState || this._pcFinishHubState.isSavingCloud) return;
      if (!this.cloudUser || !this.cloudUser.uid) {
        if (typeof this.promptCloudLoginForLibrary === 'function') {
          this.promptCloudLoginForLibrary('🔒 클라우드 저장은 로그인 후 이용할 수 있습니다.');
        } else if (typeof this.openCloudHubModal === 'function') {
          this.openCloudHubModal();
        }
        return;
      }
      const title = String(rawTitle || '').trim();
      this._pcFinishHubState.cloudDraftTitle = title;
      this._pcFinishHubState.isSavingCloud = true;
      this._renderPenchatFinishHubBody();
      try {
        if (this.isLessonPlaylistActive && typeof this.saveCurrentSlideIntoPlaylist === 'function') {
          this.saveCurrentSlideIntoPlaylist();
        }
        this._cloudExplorerSaveScope = 'all';
        this._pendingExportCloudFilter = null;
        if (typeof this.saveCurrentToMyLibrary === 'function') {
          await this.saveCurrentToMyLibrary(title || null);
        }
        this.syncPenchatMorePopoverUI();
      } finally {
        if (this._pcFinishHubState) {
          this._pcFinishHubState.isSavingCloud = false;
          this._renderPenchatFinishHubBody();
        }
      }
    }

    _renderPenchatFinishHubBody() {
      const banner = document.getElementById('penchatInstantLinkBanner');
      const st = this._pcFinishHubState;
      if (!banner || !st) return;

      banner.classList.toggle('is-collapsed', Boolean(st.collapsed));
      banner.classList.toggle('is-uploading', st.mode === 'uploading');

      const lblTitle = document.getElementById('lblPcIlbTitle');
      const lblSub = document.getElementById('lblPcIlbSub');
      const icoBadge = document.getElementById('icoPcIlbStatus');
      const btnCollapse = document.getElementById('btnPcIlbCollapse');

      if (lblTitle) lblTitle.textContent = st.title || '마무리';
      if (lblSub) lblSub.textContent = st.subMeta || st.url || '';

      if (icoBadge) {
        if (st.mode === 'uploading' || st.isIssuingLink) {
          icoBadge.className = 'pc-ilb-check is-loading';
          icoBadge.innerHTML = '<span class="pc-ilb-spinner"></span>';
        } else {
          icoBadge.className = 'pc-ilb-check';
          icoBadge.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
        }
      }

      if (btnCollapse) {
        btnCollapse.style.display = st.mode === 'uploading' ? 'none' : 'inline-flex';
        btnCollapse.title = st.collapsed ? '마무리 메뉴 펼치기' : '한 줄로 접어두기';
        btnCollapse.setAttribute('aria-expanded', st.collapsed ? 'false' : 'true');
        btnCollapse.innerHTML = st.collapsed
          ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
      }

      const bodyEl = document.getElementById('pcIlbBody');
      if (!bodyEl) return;
      if (st.mode === 'uploading') {
        bodyEl.style.display = 'none';
        return;
      }
      bodyEl.style.display = st.collapsed ? 'none' : 'flex';

      const actBox = document.getElementById('pcIlbActions');
      const saveSec = document.getElementById('pcIlbSaveSection');
      if (!actBox || !saveSec) return;
      actBox.innerHTML = '';
      saveSec.innerHTML = '';

      const checkSvg = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

      // [1안 초간결 1줄 완료 바]: 링크 복사 시 보관함 자동 저장이 완료되므로 복잡한 6버튼 저장 그리드를 제거하고
      // [재복사] · [보드 열기] · [PDF] · [🔓 허용 / 🔒 잠금] 단 1줄만 깔끔하게 제공!
      saveSec.style.display = 'none';

      const appendPdfQuickBtn = () => {
        const btnPdf = document.createElement('button');
        btnPdf.type = 'button';
        btnPdf.id = 'btnPcIlbPdfSave';
        btnPdf.className = 'pc-ilb-btn' + (st.donePdf ? ' is-done' : '');
        btnPdf.disabled = Boolean(st.isSavingPdf);
        btnPdf.innerHTML = st.donePdf
          ? `${checkSvg}<span>PDF 완료</span>`
          : '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span>PDF</span>';
        btnPdf.title = '전체 페이지를 통합 PDF 문서로 저장합니다';
        btnPdf.onclick = async () => {
          if (st.isSavingPdf) return;
          st.isSavingPdf = true;
          this._renderPenchatFinishHubBody();
          try {
            await this.exportPenchatDirectPdf({ fromFinishHub: true, forceScope: 'all' });
          } finally {
            if (this._pcFinishHubState) {
              this._pcFinishHubState.isSavingPdf = false;
              this._renderPenchatFinishHubBody();
            }
          }
        };
        actBox.appendChild(btnPdf);
      };

      if (st.url) {
        const btnRecopy = document.createElement('button');
        btnRecopy.type = 'button';
        btnRecopy.className = 'pc-ilb-btn is-primary' + (st.doneRecopy ? ' is-done' : '');
        btnRecopy.innerHTML = st.doneRecopy
          ? `${checkSvg}<span>복사됨</span>`
          : '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>재복사</span>';
        btnRecopy.onclick = async () => {
          if (typeof this._copyTextToClipboardReliable === 'function') {
            await this._copyTextToClipboardReliable(st.url).catch(() => false);
          }
          st.doneRecopy = true;
          this._renderPenchatFinishHubBody();
          this.showToast('공유 링크가 클립보드에 복사되었습니다.', { important: true });
        };
        actBox.appendChild(btnRecopy);

        if (st.mode !== 'live') {
          const btnPreview = document.createElement('button');
          btnPreview.type = 'button';
          btnPreview.className = 'pc-ilb-btn' + (st.donePreview ? ' is-done' : '');
          btnPreview.innerHTML = st.donePreview
            ? `${checkSvg}<span>보드 열기</span>`
            : '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg><span>보드 열기</span>';
          btnPreview.title = '상대방이 보는 공유 보드 화면을 바로 확인합니다';
          btnPreview.onclick = () => {
            st.donePreview = true;
            this._renderPenchatFinishHubBody();
            if (st.shortId) {
              this._pendingPreviewShortId = st.shortId;
            }
            if (typeof this.openCurrentWorkspaceInSmartViewer === 'function') {
              this.openCurrentWorkspaceInSmartViewer();
            } else if (st.hasAudio) {
              this.playAudioSync(0, 'video');
            }
          };
          actBox.appendChild(btnPreview);

          appendPdfQuickBtn();

          if (st.shortId && /^s[a-z0-9]{10,32}$/.test(st.shortId)) {
            const btnLockToggle = document.createElement('button');
            btnLockToggle.type = 'button';
            btnLockToggle.id = 'btnPcIlbBoardLockToggle';
            btnLockToggle.className = 'pc-ilb-btn' + (st.isLocked ? ' is-locked-chip' : '');
            btnLockToggle.disabled = Boolean(st.isTogglingLock);
            btnLockToggle.textContent = st.isTogglingLock
              ? '변경 중'
              : (st.isLocked ? '🔒 잠김' : '🔓 허용');
            btnLockToggle.title = st.isLocked
              ? '열람 전용 상태 (클릭하면 상대방 필기·답장 다시 허용)'
              : '상대방 필기·답장 허용 중 (클릭하면 보드 잠금)';
            btnLockToggle.onclick = () => this.togglePenchatBoardLockFromHub(st.shortId);
            actBox.appendChild(btnLockToggle);
          }
        }
      } else if (st.mode === 'post_live') {
        const btnIssue = document.createElement('button');
        btnIssue.type = 'button';
        btnIssue.className = 'pc-ilb-btn is-primary';
        btnIssue.disabled = Boolean(st.isIssuingLink);
        btnIssue.innerHTML = st.isIssuingLink
          ? '<span class="pc-ilb-btn-spin"></span><span>생성 중...</span>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>링크 복사</span>';
        btnIssue.onclick = () => this.copyStaticPenchatNoteLink({ fromFinishHub: true });
        actBox.appendChild(btnIssue);

        const btnPreview = document.createElement('button');
        btnPreview.type = 'button';
        btnPreview.className = 'pc-ilb-btn' + (st.donePreview ? ' is-done' : '');
        btnPreview.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg><span>미리보기</span>';
        btnPreview.onclick = () => {
          st.donePreview = true;
          this._renderPenchatFinishHubBody();
          if (typeof this.openCurrentWorkspaceInSmartViewer === 'function') {
            this.openCurrentWorkspaceInSmartViewer();
          }
        };
        actBox.appendChild(btnPreview);
        appendPdfQuickBtn();
      } else if (st.mode === 'recorded_no_link') {
        const btnRetry = document.createElement('button');
        btnRetry.type = 'button';
        btnRetry.className = 'pc-ilb-btn is-primary';
        btnRetry.disabled = Boolean(st.isIssuingLink);
        btnRetry.innerHTML = st.isIssuingLink
          ? '<span class="pc-ilb-btn-spin"></span><span>생성 중...</span>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>링크 재발급</span>';
        btnRetry.onclick = () => this.retryPenchatRecordedShareLink();
        actBox.appendChild(btnRetry);
        appendPdfQuickBtn();
      }
    }

    _clampPenchatFinishHubPos() {
      const banner = document.getElementById('penchatInstantLinkBanner');
      if (!banner || !banner.classList.contains('show') || !this._pcFinishHubDragPos) return;
      const vw = Math.max(280, window.innerWidth || document.documentElement.clientWidth || 360);
      const vh = Math.max(240, window.innerHeight || document.documentElement.clientHeight || 640);
      const rect = banner.getBoundingClientRect();
      const bw = Math.max(220, rect.width || banner.offsetWidth || 360);
      const bh = Math.max(40, rect.height || banner.offsetHeight || 60);
      const minX = 8;
      const maxX = Math.max(minX, vw - bw - 8);
      const minY = 8;
      const maxY = Math.max(minY, vh - bh - 8);
      const clampedX = Math.round(Math.min(maxX, Math.max(minX, this._pcFinishHubDragPos.left)));
      const clampedY = Math.round(Math.min(maxY, Math.max(minY, this._pcFinishHubDragPos.top)));
      this._pcFinishHubDragPos = { left: clampedX, top: clampedY };
      banner.classList.add('is-custom-pos');
      banner.style.left = `${clampedX}px`;
      banner.style.top = `${clampedY}px`;
    }

    _bindPenchatFinishHubDrag() {
      const banner = document.getElementById('penchatInstantLinkBanner');
      const head = document.getElementById('pcIlbDragHeader');
      if (!banner || !head || head._pcDragBound) return;
      head._pcDragBound = true;

      let dragCtx = null;
      head.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest('button')) return;
        const rect = banner.getBoundingClientRect();
        dragCtx = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: rect.left,
          origTop: rect.top,
          moved: false
        };
        if (e.pointerId !== undefined && typeof head.setPointerCapture === 'function') {
          try { head.setPointerCapture(e.pointerId); } catch (_) { }
        }
      });

      head.addEventListener('pointermove', (e) => {
        if (!dragCtx || (e.pointerId !== undefined && dragCtx.pointerId !== undefined && e.pointerId !== dragCtx.pointerId)) {
          return;
        }
        const dx = e.clientX - dragCtx.startX;
        const dy = e.clientY - dragCtx.startY;
        if (!dragCtx.moved && Math.hypot(dx, dy) < 5) return;
        dragCtx.moved = true;
        if (e.cancelable !== false) e.preventDefault();
        banner.classList.add('is-dragging');
        this._pcFinishHubDragPos = {
          left: dragCtx.origLeft + dx,
          top: dragCtx.origTop + dy
        };
        this._clampPenchatFinishHubPos();
      });

      const endDrag = (e) => {
        if (!dragCtx) return;
        if (e && e.pointerId !== undefined && dragCtx.pointerId !== undefined && e.pointerId !== dragCtx.pointerId) {
          return;
        }
        if (e && e.pointerId !== undefined && typeof head.releasePointerCapture === 'function') {
          try { head.releasePointerCapture(e.pointerId); } catch (_) { }
        }
        banner.classList.remove('is-dragging');
        dragCtx = null;
      };

      head.addEventListener('pointerup', endDrag);
      head.addEventListener('pointercancel', endDrag);
      head.addEventListener('lostpointercapture', endDrag);
      head.addEventListener('dblclick', (e) => {
        if (e.target && e.target.closest && e.target.closest('button')) return;
        if (this._pcFinishHubState && this._pcFinishHubState.mode !== 'uploading') {
          this.togglePenchatFinishHubCollapse();
        }
      });
    }

    hidePenchatInstantLinkBanner() {
      const banner = document.getElementById('penchatInstantLinkBanner');
      if (banner) {
        banner.classList.remove('show', 'is-collapsed', 'is-uploading');
      }
      this._pcFinishHubState = null;
    }

    // =========================================================================
    // 6. DOM 주입 및 이벤트 바인딩
    // =========================================================================
    _injectPenchatDOM() {
      if (document.getElementById('penchatTopChrome')) return;

      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <input type="file" id="inputPcPhoto" accept="image/*" multiple style="display:none" />
        <input type="file" id="inputPcCamera" accept="image/*" capture="environment" style="display:none" />

        <div id="penchatTopChrome">
          <!-- [1단] 상단 메인 액션바 (가로 모드에서는 중앙에 필기바가 합류하여 단 1줄로 통합!) -->
          <div class="pc-action-bar">
            <div class="pc-top-left">
              <button type="button" class="pc-icon-btn" id="btnPcMenu" title="메뉴 · 보관함 · 환경 설정" style="position: relative;">
                <svg width="17.5" height="17.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
                <span id="dotPcMenuUnreadReply" class="pc-menu-unread-dot" style="display: none;" aria-hidden="true"></span>
              </button>

              <div class="pc-v-sep"></div>

              <button type="button" class="pc-quick-import-btn" id="btnPcAddMedia" title="붙여넣기 · 파일 열기 · 빈 페이지 추가">
                <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                <span class="pc-import-lbl">자료추가</span>
              </button>

              <button type="button" class="pc-quick-import-btn pc-touch-cam-only" id="btnPcCamera" title="카메라로 찍어 즉시 페이지 추가">
                <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <span class="pc-import-lbl">촬영</span>
              </button>
            </div>

            <!-- 소형 가로 모드(폰 가로) 전용 중앙 인라인 필기바 슬롯 -->
            <div class="pc-action-center-slot" id="pcActionCenterSlot"></div>

            <div class="pc-top-right" id="pcTopRightGroup">
              <div class="pc-weapons-idle">
                <button type="button" class="pc-weapon-btn pc-weapon-link" id="btnPcCopyLink" title="필기 보드 링크 즉시 복사 + 보관함 자동 저장">
                  <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  <span>링크 복사</span>
                </button>

                <button type="button" class="pc-weapon-btn pc-weapon-rec" id="btnPcStartRec" title="원테이크 음성 녹화 시작 (중단 누르면 링크 복사 + 보관함 자동 저장)">
                  <span class="pc-rec-dot"></span>
                  <span>녹화</span>
                </button>

                <button type="button" class="pc-weapon-btn pc-weapon-live" id="btnPcStartLive" title="누르는 즉시 실시간 화면공유 시작 & 링크 자동 복사">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/></svg>
                  <span>화면공유</span>
                </button>
              </div>

              <!-- 녹화 진행 중 캡슐 -->
              <div class="pc-active-rec-pill">
                <span class="pc-pulse-dot"></span>
                <span class="pc-rec-timer" id="lblPcRecTimer">00:00</span>
                <button type="button" class="pc-rec-pause-btn" id="btnPcPauseRec" title="일시정지 / 이어녹화">
                  <svg id="icoPcRecPause" width="10.5" height="10.5" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="4.5" height="16" rx="1.2"/><rect x="14.5" y="4" width="4.5" height="16" rx="1.2"/></svg>
                </button>
                <button type="button" class="pc-rec-stop-copy-btn" id="btnPcStopAndCopy">
                  <svg width="9.5" height="9.5" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>
                  <span>중단 · 링크복사</span>
                </button>
              </div>

              <!-- 실시간 공유 진행 중 캡슐 -->
              <div class="pc-active-live-pill">
                <span class="pc-live-dot"></span>
                <span class="pc-live-status" id="lblPcLiveStatus">LIVE · 대기중</span>
                <button type="button" class="pc-live-copy-btn" id="btnPcLiveCopy">
                  <svg width="11.5" height="11.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  <span>복사</span>
                </button>
                <button type="button" class="pc-live-stop-btn" id="btnPcLiveStop">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  <span>종료</span>
                </button>
              </div>

              <button type="button" class="pc-icon-btn" id="btnPcFullscreen" title="전체화면 전환 (브라우저 탭 · 주소창 숨기기)">
                <svg id="icoPcFullscreen" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
              </button>
            </div>
          </div>

          <!-- [2단] 세로 모드 전용 고정 필기바 -->
          <div class="pc-ink-bar" id="pcInkBarRow2">
            <div class="pc-ink-scroll" id="pcInkScrollWrap">
              <button type="button" class="pc-tool-btn active" data-pc-tool="pen" title="펜 (재클릭 시 굵기 · 점선)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>
                <span class="pc-pen-color-dot" id="pcPenColorBadge" style="background:${PENCHAT_DEFAULT_COLOR};"></span>
              </button>

              <button type="button" class="pc-tool-btn" data-pc-tool="highlighter" title="형광펜">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>
              </button>

              <button type="button" class="pc-tool-btn" data-pc-tool="shapes" title="도형 (사각형 · 원 · 직선 · 삼각형 · 호)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
              </button>

              <button type="button" class="pc-tool-btn is-laser" data-pc-tool="laser" title="레이저 포인터">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/></svg>
              </button>

              <button type="button" class="pc-tool-btn" data-pc-tool="eraser" title="획 지우개">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.8 2.4c.8-.8 2-.8 2.8 0L21 6.8c.8.8.8 2 0 2.8L11 19.6"/></svg>
              </button>

              <button type="button" class="pc-tool-btn pc-tablet-only" data-pc-tool="lasso" title="올가미 선택 이동">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 22a5 5 0 0 1-2-4"/><path d="M7 16.93c.96.43 1.96.74 2.99.91"/><path d="M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2"/><path d="M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>
              </button>

              <div class="pc-v-sep"></div>

              <button type="button" class="pc-color-dot active" data-pc-color="#dc2626" style="background:#dc2626;" title="빨강"></button>
              <button type="button" class="pc-color-dot" data-pc-color="#2563eb" style="background:#2563eb;" title="파랑"></button>
              <button type="button" class="pc-color-dot" data-pc-color="#1e293b" style="background:#18181b;" title="검정"></button>
              <button type="button" class="pc-color-dot pc-tablet-only" data-pc-color="#16a34a" style="background:#16a34a;" title="초록"></button>
              <button type="button" class="pc-color-dot pc-tablet-only" data-pc-color="#7c3aed" style="background:#7c3aed;" title="보라"></button>

              <div class="pc-v-sep"></div>

              <button type="button" class="pc-tool-btn" id="btnPcUndo" title="실행 취소">
                <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
              </button>
              <button type="button" class="pc-tool-btn pc-tablet-only" id="btnPcRedo" title="다시 실행">
                <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
              </button>
              <button type="button" class="pc-tool-btn pc-tablet-only" id="btnPcClearInk" title="현재 페이지 필기 비우기">
                <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>

            <button type="button" class="pc-thumb-toggle-btn" id="btnPcThumbToggle" title="상단 페이지 썸네일 펼치기/접기">
              <span id="lblPcPageCounter">1 / 1</span>
              <svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>

          <!-- [3단] 상단 실시간 시각적 페이지 썸네일 바 -->
          <div class="pc-thumb-bar" id="penchatThumbBar"></div>
        </div>

        <!-- 좌상단 [☰ 메뉴] 초간결 1열 팝오버 (줄바꿈 0% 보장) -->
        <div class="pc-popover" id="pcMainMenuPopover">
          <button type="button" class="pc-pop-item" id="btnPcMenuNewBoard">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>
              <span>새 보드</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMenuCloudVault">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg></span>
              <span>클라우드 보관함</span>
            </span>
            <span id="badgePcMenuUnreadReply" class="pc-menu-unread-pill" style="display: none;">🔔 답장 1</span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMenuExportPdf">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>
              <span>PDF 내보내기</span>
            </span>
            <span class="pc-kbd-tag" id="lblPcMenuPdfTag">PDF</span>
          </button>
          <div class="pc-pop-sep"></div>
          <button type="button" class="pc-pop-item" id="btnPcMenuBizCard">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="11" r="2.2"/><path d="M4.5 16.5c.7-1.5 2-2.2 3.5-2.2s2.8.7 3.5 2.2"/><line x1="14" y1="9.5" x2="19" y2="9.5"/><line x1="14" y1="13.5" x2="18" y2="13.5"/></svg></span>
              <span>내 명함 설정</span>
            </span>
            <span class="pc-kbd-tag" id="lblPcMenuBizTag">설정</span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMenuBoardStyle">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg></span>
              <span>배경 · 펜 스타일</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMenuSettings">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span>
              <span>환경 설정</span>
            </span>
          </button>
          <div class="pc-pop-sep" id="sepPcMenuInstallApp"></div>
          <button type="button" class="pc-pop-item" id="btnPcMenuInstallApp">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 8v6"/><path d="m9.5 11.5 2.5 2.5 2.5-2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg></span>
              <span>앱 설치</span>
            </span>
            <span class="pc-kbd-tag" id="lblPcMenuInstallHint">홈 화면</span>
          </button>
        </div>

        <!-- 좌상단 [+ 자료추가] 초간결 1줄 팝오버 (파일 열기 통합) -->
        <div class="pc-popover" id="pcAddMediaPopover" style="left: 52px;">
          <button type="button" class="pc-pop-item" id="btnPcPopPaste">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>
              <span>붙여넣기</span>
            </span>
            <span class="pc-kbd-tag pc-fine-pointer-only">Ctrl+V</span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcPopFile">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></span>
              <span>파일 열기</span>
            </span>
            <span class="pc-kbd-tag">PDF·이미지</span>
          </button>
          <button type="button" class="pc-pop-item pc-touch-cam-only" id="btnPcPopPhoto">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></span>
              <span>사진첩 열기</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item pc-touch-cam-only" id="btnPcPopCamera">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>
              <span>카메라 촬영</span>
            </span>
          </button>
          <div class="pc-pop-sep"></div>
          <button type="button" class="pc-pop-item" id="btnPcPopBlank">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg></span>
              <span>빈 페이지 추가</span>
            </span>
          </button>
        </div>

        <!-- 우상단 [⋯] 원클릭 직결 내보내기 · 저장 · 내 명함 · 한도 팝오버 (구형 2탭 모달 완전 제거) -->
        <div class="pc-popover align-right pc-more-export-popover" id="pcMoreSharePopover">
          <div class="pc-more-split-row" id="rowPcMoreStaticLink">
            <button type="button" class="pc-more-split-main" id="btnPcMoreStaticLink">
              <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
              <span>필기 링크 복사</span>
            </button>
            <span class="pc-kbd-tag" id="lblPcMoreStaticExpiry">3일 후 만료</span>
            <div class="pc-mini-scope-group" id="wrapPcShareExpiryChips" style="display:none;">
              <button type="button" class="pc-mini-scope-chip" data-pc-exp-days="1">1일</button>
              <button type="button" class="pc-mini-scope-chip active" data-pc-exp-days="7">7일</button>
              <button type="button" class="pc-mini-scope-chip" data-pc-exp-days="30">30일</button>
            </div>
          </div>

          <div class="pc-more-split-row" id="rowPcMorePdf">
            <button type="button" class="pc-more-split-main" id="btnPcMoreExportPdf">
              <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9.5 15.5 12 18 14.5 15.5"/></svg></span>
              <span>PDF 내보내기</span>
            </button>
            <span class="pc-kbd-tag" id="lblPcPdfSingleTag">PDF</span>
            <div class="pc-mini-scope-group" id="wrapPcPdfScopeChips" style="display:none;">
              <button type="button" class="pc-mini-scope-chip active" id="btnPcPdfScopeAll">전체 2p</button>
              <button type="button" class="pc-mini-scope-chip" id="btnPcPdfScopeCur">현재</button>
            </div>
          </div>

          <div class="pc-pop-sep"></div>

          <button type="button" class="pc-pop-item" id="btnPcMoreCloudSave">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg></span>
              <span>클라우드에 저장</span>
            </span>
            <span class="pc-kbd-tag" id="lblPcMoreCloudUsage">100 MB</span>
          </button>

          <div class="pc-inline-drawer-box" id="boxPcInlineCloudSave">
            <div class="pc-inline-save-row">
              <input type="text" id="inpPcInlineCloudTitle" class="pc-inline-save-input" placeholder="보관함 제목" autocomplete="off" spellcheck="false" />
              <button type="button" class="pc-inline-save-confirm" id="btnPcInlineCloudConfirm">저장</button>
              <button type="button" class="pc-inline-save-vault" id="btnPcInlineOpenVault" title="클라우드 보관함 폴더 선택하여 저장">
                <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              </button>
            </div>
          </div>

          <button type="button" class="pc-pop-item" id="btnPcMoreLocalSave">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
              <span>내 기기에 저장</span>
            </span>
            <span class="pc-kbd-tag">음성 포함</span>
          </button>

          <div class="pc-pop-sep"></div>

          <button type="button" class="pc-pop-item" id="btnPcMoreCardRow">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="11" r="2.2"/><path d="M4.5 16.5c.7-1.5 2-2.2 3.5-2.2s2.8.7 3.5 2.2"/><line x1="14" y1="9.5" x2="19" y2="9.5"/><line x1="14" y1="13.5" x2="18" y2="13.5"/></svg></span>
              <span>내 명함 설정</span>
            </span>
            <span class="pc-card-status-pill">
              <span class="pc-card-status-dot" id="dotPcMoreCardStatus" style="display:none;"></span>
              <span class="pc-card-status-txt" id="lblPcMoreCardStatus">설정</span>
            </span>
          </button>

          <div class="pc-inline-drawer-box" id="boxPcInlineCardPresets"></div>

          <div class="pc-quota-summary-box" id="boxPcMoreQuotaCard">
            <div class="pc-quota-head">
              <span class="pc-quota-plan-badge" id="lblPcQuotaPlanBadge">Free 플랜</span>
              <button type="button" class="pc-quota-upgrade-btn" id="btnPcQuotaAction">Pro 업그레이드 ↗</button>
            </div>
            <div class="pc-quota-row">
              <span>실시간 화면공유</span>
              <strong id="lblPcQuotaLiveVal">1회 10분 · 일 1회</strong>
            </div>
            <div class="pc-quota-row">
              <span>공유 링크</span>
              <strong id="lblPcQuotaLinkVal">3일 만료 · 오늘 5/5건</strong>
            </div>
          </div>
        </div>

        <!-- 펜 세부 팝오버 -->
        <div class="pc-sub-pill-pop" id="pcPenPopover">
          <button type="button" class="pc-pill-chip" data-pc-size="2.0">얇게</button>
          <button type="button" class="pc-pill-chip active" data-pc-size="3.4">보통</button>
          <button type="button" class="pc-pill-chip" data-pc-size="6.4">굵게</button>
          <div class="pc-v-sep"></div>
          <button type="button" class="pc-pill-chip" id="btnPcToggleDashed">점선</button>
        </div>

        <!-- 도형 세부 팝오버 (100% Pure Geometric SVG Vectors) -->
        <div class="pc-sub-pill-pop" id="pcShapePopover">
          <button type="button" class="pc-pill-chip" data-pc-shape="rect"><svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/></svg><span>사각형</span></button>
          <button type="button" class="pc-pill-chip" data-pc-shape="circle"><svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/></svg><span>원</span></button>
          <button type="button" class="pc-pill-chip" data-pc-shape="line"><svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="19" y2="5"/></svg><span>직선</span></button>
          <button type="button" class="pc-pill-chip" data-pc-shape="triangle"><svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 4 21 19 3 19"/></svg><span>삼각형</span></button>
          <button type="button" class="pc-pill-chip" data-pc-shape="arc"><svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17a9 9 0 0 1 16 0"/></svg><span>호</span></button>
        </div>

        <!-- 녹화 종료 · 화면공유 종료 올인원 마무리 플로팅 허브 (닫기 전까지 상시 유지 · 드래그 이동 · 1줄 접기 지원) -->
        <div id="penchatInstantLinkBanner" role="region" aria-label="설명 마무리 및 저장 허브">
          <div class="pc-ilb-top" id="pcIlbDragHeader" title="드래그하여 위치 이동 · 더블클릭 시 접기/펼치기">
            <div class="pc-ilb-head-left">
              <span class="pc-ilb-check" id="icoPcIlbStatus">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <div class="pc-ilb-head-titles">
                <div class="pc-ilb-title" id="lblPcIlbTitle">공유 링크가 자동 복사되었습니다</div>
                <div class="pc-ilb-sub" id="lblPcIlbSub">penchat.net</div>
              </div>
            </div>
            <div class="pc-ilb-head-btns">
              <button type="button" class="pc-ilb-head-btn" id="btnPcIlbCollapse" aria-label="접기 또는 펼치기" title="한 줄로 접어두기">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
              </button>
              <button type="button" class="pc-ilb-close" id="btnPcIlbClose" aria-label="닫기" title="마무리 창 닫기">
                <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
          <div class="pc-ilb-body" id="pcIlbBody">
            <div class="pc-ilb-actions" id="pcIlbActions"></div>
            <div class="pc-ilb-save-section" id="pcIlbSaveSection"></div>
          </div>
        </div>

        <!-- 빈 화면 스튜디오 중앙 4칸 시작 카드 (붙여넣기 · 파일 열기 · 클라우드 보관함 · 빈 화면 시작) -->
        <div id="penchatEmptyGuide">
          <div class="pc-empty-head">
            <div class="pc-empty-title">자료 추가</div>
          </div>
          <div class="pc-empty-grid">
            <button type="button" class="pc-empty-tile" id="btnEmptyPaste">
              <span class="pc-empty-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </span>
              <span class="pc-empty-label-wrap">
                <span class="pc-empty-name">붙여넣기</span>
                <span class="pc-kbd-tag pc-fine-pointer-only">Ctrl+V</span>
              </span>
            </button>
            <button type="button" class="pc-empty-tile" id="btnEmptyFile">
              <span class="pc-empty-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              </span>
              <span class="pc-empty-label-wrap">
                <span class="pc-empty-name">파일 열기</span>
                <span class="pc-kbd-tag">PDF·이미지</span>
              </span>
            </button>
            <button type="button" class="pc-empty-tile" id="btnEmptyVault">
              <span class="pc-empty-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
              </span>
              <span class="pc-empty-label-wrap">
                <span class="pc-empty-name">클라우드 보관함</span>
              </span>
            </button>
            <button type="button" class="pc-empty-tile" id="btnEmptyBlankStart">
              <span class="pc-empty-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>
              </span>
              <span class="pc-empty-label-wrap">
                <span class="pc-empty-name">빈 화면 시작</span>
              </span>
            </button>
          </div>
        </div>

        <!-- 독립 플로팅 [필기 ⇄ 이동] 원탭 토글 버튼 -->
        <div id="penchatPanClutchDock">
          <button type="button" class="pc-clutch-main-btn" id="btnPenchatPanClutch" aria-pressed="false" title="탭: 필기 ⇄ 화면 이동 전환 · 꾸욱 눌러 드래그: 버튼 위치 이동">
            <span class="pc-toggle-state pc-state-ink">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                <path d="M2 2l7.586 7.586"/>
              </svg>
              <span class="pc-clutch-lbl">필기</span>
              <span class="pc-toggle-color-dot" id="pcToggleInkColorDot" style="background:${PENCHAT_DEFAULT_COLOR};"></span>
            </span>
            <span class="pc-toggle-state pc-state-pan">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="5 9 2 12 5 15"/>
                <polyline points="9 5 12 2 15 5"/>
                <polyline points="15 19 12 22 9 19"/>
                <polyline points="19 9 22 12 19 15"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <line x1="12" y1="2" x2="12" y2="22"/>
              </svg>
              <span class="pc-clutch-lbl">이동</span>
            </span>
          </button>
          <div class="pc-clutch-fit-col">
            <button type="button" class="pc-clutch-fit-btn" id="btnPenchatResetFit" title="100% 전체 화면 맞춤">100%</button>
            <button type="button" class="pc-clutch-width-btn" id="btnPenchatFitWidth" title="세로 문서를 와이드 화면 가로폭에 맞춰 크게 보기">가로맞춤</button>
          </div>
        </div>

        <!-- [☰ ➔ 앱 설치] 기기·브라우저 맞춤 안내 모달 (아이패드 우상단 포인팅 / 아이폰 하단 포인팅 / 인앱 브라우저 외부열기) -->
        <div id="penchatPwaInstallModal" role="dialog" aria-modal="true" aria-labelledby="lblPcPwaGuideTitle">
          <div class="pc-pwa-guide-card">
            <div class="pc-pwa-arrow-top">
              <span id="lblPcPwaTopArrow">바로 위 주소창 옆 공유 아이콘을 눌러주세요</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </div>
            <div class="pc-pwa-head">
              <div class="pc-pwa-brand">
                <svg class="pc-pwa-app-icon" viewBox="0 0 120 120" aria-hidden="true">
                  <defs>
                    <linearGradient id="pcPwaIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#2563EB"/>
                      <stop offset="100%" stop-color="#4338CA"/>
                    </linearGradient>
                  </defs>
                  <rect width="120" height="120" rx="26" fill="url(#pcPwaIconGrad)"/>
                  <g transform="skewX(-12) translate(11.2, -1)">
                    <path fill="#FFFFFF" fill-rule="evenodd" d="M40 27 H68 C83 27 93 36.5 93 50.5 C93 64.5 83 74 68 74 H54 V84 L40 97 V27 Z M54 40 V61 H66.5 C74 61 78.5 56.5 78.5 50.5 C78.5 44.5 74 40 66.5 40 H54 Z"/>
                  </g>
                </svg>
                <div>
                  <div class="pc-pwa-title" id="lblPcPwaGuideTitle">홈 화면에 앱 추가</div>
                  <div class="pc-pwa-sub" id="lblPcPwaGuideSub">주소창 없이 넓은 풀화면 앱으로 바로 열립니다</div>
                </div>
              </div>
              <button type="button" class="pc-pwa-close-btn" id="btnClosePcPwaGuide" aria-label="닫기" title="닫기">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div class="pc-pwa-steps" id="boxPcPwaGuideSteps"></div>
            <div class="pc-pwa-actions" id="boxPcPwaGuideActions"></div>
            <div class="pc-pwa-arrow-bottom">
              <span>하단 주소창의 공유 아이콘을 눌러주세요</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
            </div>
          </div>
        </div>
      `;

      while (wrap.firstElementChild) {
        document.body.appendChild(wrap.firstElementChild);
      }
    }

    _closeAllPenchatPopovers() {
      document.querySelectorAll('.pc-popover.show, .pc-sub-pill-pop.show').forEach(el => el.classList.remove('show'));
      const cloudBox = document.getElementById('boxPcInlineCloudSave');
      if (cloudBox) cloudBox.classList.remove('show');
      const cardBox = document.getElementById('boxPcInlineCardPresets');
      if (cardBox) cardBox.classList.remove('show');
      const addBtn = document.getElementById('btnPcAddMedia');
      if (addBtn) addBtn.classList.remove('is-open');
    }

    _togglePenchatPopover(id, anchorEl = null) {
      this.dismissPenchatEmptyGuide();
      const el = document.getElementById(id);
      if (!el) return;
      const wasOpen = el.classList.contains('show');
      this._closeAllPenchatPopovers();
      if (!wasOpen) {
        if (!this.isDrawerCollapsed && typeof this.closeDrawer === 'function') {
          this.closeDrawer();
        }
        if (id === 'pcMainMenuPopover') {
          this.syncPenchatPwaInstallMenuUI();
          this.syncPenchatMorePopoverUI();
        }
        if (id === 'pcMoreSharePopover') {
          this.syncPenchatMorePopoverUI();
        }
        if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
          const r = anchorEl.getBoundingClientRect();
          if (id === 'pcMainMenuPopover' || id === 'pcAddMediaPopover') {
            el.style.left = `${Math.max(10, Math.round(r.left))}px`;
            el.style.top = `${Math.round(r.bottom + 6)}px`;
          } else if (id === 'pcMoreSharePopover') {
            el.style.top = `${Math.round(r.bottom + 6)}px`;
            el.style.right = `${Math.max(10, Math.round((window.innerWidth || 1024) - r.right))}px`;
          }
        }
        el.classList.add('show');
        if (id === 'pcAddMediaPopover') {
          const addBtn = document.getElementById('btnPcAddMedia');
          if (addBtn) addBtn.classList.add('is-open');
        }
      }
    }

    _selectPenchatTool(toolName) {
      this.dismissPenchatEmptyGuide();
      this._closeAllPenchatPopovers();
      if (!this.isInkMode && typeof this.toggleInkMode === 'function') {
        this.toggleInkMode(true);
      }

      if (toolName === 'swipe') {
        this.setPenchatPanMode(true);
        return;
      }

      this._isPenchatSwipeMode = false;
      this._lastPenchatInkTool = toolName;
      if (this._isPenchatPanMode) {
        this.setPenchatPanMode(false);
      }
      if (toolName !== 'shapes' && typeof this.clearQuickShapeMode === 'function') {
        this.clearQuickShapeMode();
      }
      if (toolName !== 'shapes') {
        this.setActiveInkTool(toolName);
      }

      document.querySelectorAll('[data-pc-tool]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-pc-tool') === toolName);
      });
    }

    _applyPenchatInkColor(color) {
      const origDot = document.querySelector(`.ink-color-dot[data-color="${color}"]`);
      if (origDot) {
        origDot.click();
      } else {
        this.inkColor = color;
      }
      const badge = document.getElementById('pcPenColorBadge');
      if (badge) badge.style.background = color;
      const toggleBadge = document.getElementById('pcToggleInkColorDot');
      if (toggleBadge) toggleBadge.style.background = color;
      document.querySelectorAll('.pc-color-dot').forEach(d => {
        d.classList.toggle('active', d.getAttribute('data-pc-color') === color);
      });
    }

    _bindPenchatEvents() {
      // 파일 인풋 핸들러 (촬영 & 사진첩)
      ['inputPcCamera', 'inputPcPhoto'].forEach(id => {
        const inp = document.getElementById(id);
        if (!inp) return;
        inp.addEventListener('change', async (e) => {
          const files = Array.from(e.target.files || []).filter(f => f && f.type.startsWith('image/'));
          e.target.value = '';
          if (files.length > 0) {
            await this.loadImagesOnePerSlide(files);
            if (files.length >= 2) this._penchatManualThumbPref = null;
            this.refreshPenchatThumbnails();
            this.syncPenchatEmptyGuideUI();
          }
        });
      });

      // 상단 1단 버튼들
      document.getElementById('btnPcMenu').onclick = (e) => this._togglePenchatPopover('pcMainMenuPopover', e.currentTarget);
      const btnTopCam = document.getElementById('btnPcCamera');
      if (btnTopCam) btnTopCam.onclick = () => this.triggerPenchatCameraCapture();
      document.getElementById('btnPcAddMedia').onclick = (e) => this._togglePenchatPopover('pcAddMediaPopover', e.currentTarget);

      document.getElementById('btnPcStartRec').onclick = () => this.startPenchatOneTakeRecording();
      document.getElementById('btnPcPauseRec').onclick = () => {
        if (typeof this.togglePauseAudioRecording === 'function') {
          this.togglePauseAudioRecording();
          this.syncPenchatTopBarState();
        }
      };
      document.getElementById('btnPcStopAndCopy').onclick = () => this.stopPenchatRecordingAndCopyLink();

      document.getElementById('btnPcStartLive').onclick = () => this.handleStartOrCopyLiveBoardLink();
      document.getElementById('btnPcLiveCopy').onclick = () => this.handleStartOrCopyLiveBoardLink();
      document.getElementById('btnPcLiveStop').onclick = async () => {
        await this.stopLiveBoardBroadcast({ reason: 'manual' });
      };

      const btnCopyTop = document.getElementById('btnPcCopyLink');
      if (btnCopyTop) {
        btnCopyTop.onclick = () => this.copyStaticPenchatNoteLink();
      }
      const btnMoreTop = document.getElementById('btnPcMoreShare');
      if (btnMoreTop) {
        btnMoreTop.onclick = (e) => this._togglePenchatPopover('pcMoreSharePopover', e.currentTarget);
      }
      const btnIlbCollapse = document.getElementById('btnPcIlbCollapse');
      if (btnIlbCollapse) {
        btnIlbCollapse.onclick = () => this.togglePenchatFinishHubCollapse();
      }
      document.getElementById('btnPcIlbClose').onclick = () => this.hidePenchatInstantLinkBanner();
      this._bindPenchatFinishHubDrag();

      // 브라우저 전체화면 토글 (탭·주소창 숨김)
      const btnFs = document.getElementById('btnPcFullscreen');
      if (btnFs) {
        const canFs = Boolean(
          document.fullscreenEnabled ||
          document.webkitFullscreenEnabled ||
          (document.documentElement && (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen))
        );
        if (!canFs) {
          btnFs.style.display = 'none';
        } else {
          const syncFsIcon = () => {
            const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
            const ico = document.getElementById('icoPcFullscreen');
            if (ico) {
              ico.innerHTML = isFs
                ? '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>'
                : '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>';
            }
            requestAnimationFrame(() => this._relayoutCanvasForPenchatChrome());
          };
          btnFs.onclick = async () => {
            this._closeAllPenchatPopovers();
            try {
              const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
              if (isFs) {
                if (document.exitFullscreen) await document.exitFullscreen();
                else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
              } else {
                const el = document.documentElement;
                if (el.requestFullscreen) await el.requestFullscreen();
                else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
              }
            } catch (_) { }
          };
          document.addEventListener('fullscreenchange', syncFsIcon);
          document.addEventListener('webkitfullscreenchange', syncFsIcon);
        }
      }

      // 녹화 타이머 및 무료 실시간 화면공유 잔여 시간 실시간 갱신 (200ms)
      setInterval(() => {
        if (this.isAudioRecording) {
          const lbl = document.getElementById('lblPcRecTimer');
          if (lbl && typeof this.getAudioRecordElapsedMs === 'function') {
            lbl.textContent = this.formatAudioTimeMmSs(this.getAudioRecordElapsedMs());
          }
        }
        if (this.isLiveBroadcasting && this._liveRoomTier === 'free' && this._liveExpireAtMs > 0) {
          this.syncPenchatTopBarState();
        }
      }, 200);

      // 좌상단 메뉴 팝오버 액션
      document.getElementById('btnPcMenuNewBoard').onclick = () => this.requestPenchatNewBoardReset();
      document.getElementById('btnPcMenuCloudVault').onclick = () => {
        this._closeAllPenchatPopovers();
        if (!this.isDrawerCollapsed && typeof this.closeDrawer === 'function') {
          this.closeDrawer();
        }
        const btnCloud = document.getElementById('btnCloudHub');
        if (btnCloud) btnCloud.click();
      };
      const btnMenuPdf = document.getElementById('btnPcMenuExportPdf');
      if (btnMenuPdf) {
        btnMenuPdf.onclick = () => this.exportPenchatDirectPdf({ forceScope: 'all' });
      }
      const btnMenuBiz = document.getElementById('btnPcMenuBizCard');
      if (btnMenuBiz) {
        btnMenuBiz.onclick = () => {
          this._closeAllPenchatPopovers();
          if (typeof this.openPromoBannerSettingsModal === 'function') {
            this.openPromoBannerSettingsModal();
          } else {
            this.handlePenchatCardRowClick();
          }
        };
      }
      document.getElementById('btnPcMenuBoardStyle').onclick = () => {
        this._closeAllPenchatPopovers();
        if (!this.isDrawerCollapsed && this.activeDrawerPanel === 'panelStyle' && typeof this.closeDrawer === 'function') {
          this.closeDrawer();
          return;
        }
        if (typeof this.openDrawer === 'function') this.openDrawer('panelStyle');
      };
      document.getElementById('btnPcMenuSettings').onclick = () => {
        this._closeAllPenchatPopovers();
        if (!this.isDrawerCollapsed && this.activeDrawerPanel === 'panelSettings' && typeof this.closeDrawer === 'function') {
          this.closeDrawer();
          return;
        }
        if (typeof this.openDrawer === 'function') this.openDrawer('panelSettings');
      };
      const btnMenuInstall = document.getElementById('btnPcMenuInstallApp');
      if (btnMenuInstall) {
        btnMenuInstall.onclick = () => this.handlePenchatInstallAppClick();
      }

      // 자료추가 팝오버 & 빈 화면 시작 4칸 카드 액션
      const btnPopCam = document.getElementById('btnPcPopCamera');
      if (btnPopCam) btnPopCam.onclick = () => this.triggerPenchatCameraCapture();
      const btnPopPhoto = document.getElementById('btnPcPopPhoto');
      if (btnPopPhoto) btnPopPhoto.onclick = () => this.triggerPenchatPhotoGallery();
      document.getElementById('btnPcPopPaste').onclick = () => this.pasteImageFromClipboardButton();
      document.getElementById('btnPcPopFile').onclick = () => this.triggerPenchatFileOpen();
      document.getElementById('btnPcPopBlank').onclick = () => {
        this._closeAllPenchatPopovers();
        this.appendBlankCanvasToPlaylist();
      };

      document.getElementById('btnEmptyPaste').onclick = () => this.pasteImageFromClipboardButton();
      document.getElementById('btnEmptyFile').onclick = () => this.triggerPenchatFileOpen();
      document.getElementById('btnEmptyVault').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnCloud = document.getElementById('btnCloudHub');
        if (btnCloud) btnCloud.click();
      };
      document.getElementById('btnEmptyBlankStart').onclick = () => this.startPenchatBlankBoard();

      // 우상단 [⋯] 원클릭 직결 팝오버 액션 (구형 내보내기 2탭 모달 완전 분리)
      document.getElementById('btnPcMoreStaticLink').onclick = () => this.copyStaticPenchatNoteLink();
      const wrapShareExpChips = document.getElementById('wrapPcShareExpiryChips');
      if (wrapShareExpChips) {
        wrapShareExpChips.querySelectorAll('[data-pc-exp-days]').forEach((chip) => {
          chip.onclick = (e) => {
            e.stopPropagation();
            const days = parseInt(chip.getAttribute('data-pc-exp-days') || '7', 10);
            const applied = typeof this.setProSelectedShareExpiryDays === 'function'
              ? this.setProSelectedShareExpiryDays(days)
              : days;
            if (typeof this.showToast === 'function') {
              this.showToast(`공유 링크 만료 기한이 ${applied}일로 설정되었습니다.`);
            }
          };
        });
      }
      document.getElementById('btnPcMoreExportPdf').onclick = () => this.exportPenchatDirectPdf();
      document.getElementById('btnPcPdfScopeAll').onclick = (e) => {
        e.stopPropagation();
        this._penchatPdfScope = 'all';
        this.syncPenchatMorePopoverUI();
      };
      document.getElementById('btnPcPdfScopeCur').onclick = (e) => {
        e.stopPropagation();
        this._penchatPdfScope = 'current';
        this.syncPenchatMorePopoverUI();
      };
      document.getElementById('btnPcMoreCloudSave').onclick = (e) => {
        e.stopPropagation();
        this.togglePenchatInlineCloudSave();
      };
      document.getElementById('btnPcInlineCloudConfirm').onclick = (e) => {
        e.stopPropagation();
        this.confirmPenchatInlineCloudSave();
      };
      document.getElementById('btnPcInlineOpenVault').onclick = (e) => {
        e.stopPropagation();
        this.openPenchatCloudVaultWithInlineTitle();
      };
      const inpInlineCloud = document.getElementById('inpPcInlineCloudTitle');
      if (inpInlineCloud) {
        inpInlineCloud.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Enter') {
            e.preventDefault();
            this.confirmPenchatInlineCloudSave();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            const box = document.getElementById('boxPcInlineCloudSave');
            if (box) box.classList.remove('show');
          }
        });
      }
      document.getElementById('btnPcMoreLocalSave').onclick = () => this.exportPenchatLocalFile();
      document.getElementById('btnPcMoreCardRow').onclick = (e) => {
        e.stopPropagation();
        this.handlePenchatCardRowClick();
      };
      document.getElementById('btnPcQuotaAction').onclick = (e) => {
        e.stopPropagation();
        this._closeAllPenchatPopovers();
        if (typeof this.openProPricingModal === 'function') {
          this.openProPricingModal('pro');
        }
      };

      // 열린 팝오버 및 서랍(#railDrawer) 바깥 영역 클릭 시 자동 닫기 + 초기 4칸 시작 메뉴 외 타 버튼/캔버스 조작 시 즉시 숨김
      document.addEventListener('pointerdown', (e) => {
        const t = e.target;
        if (!t || typeof t.closest !== 'function') return;

        if (!t.closest('#penchatEmptyGuide') && !t.closest('#toastNotification')) {
          this.dismissPenchatEmptyGuide();
        }

        if (
          !this.isDrawerCollapsed &&
          typeof this.closeDrawer === 'function' &&
          !t.closest('#railDrawer') &&
          !t.closest('#pcMainMenuPopover') &&
          !t.closest('#btnPcMenu') &&
          !t.closest('.smart-modal-backdrop') &&
          !t.closest('.cloud-dup-modal-backdrop') &&
          !t.closest('.pricing-login-notice-backdrop')
        ) {
          this.closeDrawer();
        }

        const openPop = document.querySelector('.pc-popover.show, .pc-sub-pill-pop.show');
        if (!openPop) return;
        if (
          t.closest('.pc-popover') ||
          t.closest('.pc-sub-pill-pop') ||
          t.closest('#btnPcMenu') ||
          t.closest('#btnPcAddMedia') ||
          t.closest('#btnPcMoreShare') ||
          t.closest('[data-pc-tool="pen"]') ||
          t.closest('[data-pc-tool="shapes"]')
        ) {
          return;
        }
        this._closeAllPenchatPopovers();
      }, true);

      window.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const openPop = document.querySelector('.pc-popover.show, .pc-sub-pill-pop.show');
        if (openPop) {
          this._closeAllPenchatPopovers();
          return;
        }
        if (
          !this.isDrawerCollapsed &&
          typeof this.closeDrawer === 'function' &&
          !(typeof this._hasBlockingTopModalOpen === 'function' && this._hasBlockingTopModalOpen())
        ) {
          this.closeDrawer();
        }
      });

      // 2단 상단 고정 필기바 도구들
      document.querySelectorAll('[data-pc-tool]').forEach(btn => {
        btn.onclick = () => {
          const tool = btn.getAttribute('data-pc-tool');
          if (tool === 'pen' && btn.classList.contains('active') && !this._isPenchatSwipeMode && !this._isPenchatPanMode) {
            this._togglePenchatPopover('pcPenPopover');
            return;
          }
          if (tool === 'shapes') {
            this._togglePenchatPopover('pcShapePopover');
            return;
          }
          this._selectPenchatTool(tool);
        };
      });

      // 펜 굵기 & 점선 팝오버
      document.querySelectorAll('[data-pc-size]').forEach(chip => {
        chip.onclick = () => {
          const sz = parseFloat(chip.getAttribute('data-pc-size')) || 3.4;
          const slider = document.getElementById('sliderInkSize');
          if (slider) {
            slider.value = String(sz);
            slider.dispatchEvent(new Event('input', { bubbles: true }));
          } else {
            this.inkSize = sz;
          }
          document.querySelectorAll('[data-pc-size]').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
        };
      });

      document.getElementById('btnPcToggleDashed').onclick = (e) => {
        this.isPenDashed = !this.isPenDashed;
        e.currentTarget.classList.toggle('active', Boolean(this.isPenDashed));
        if (typeof this.syncInkToolbarUI === 'function') this.syncInkToolbarUI();
      };

      // 도형 팝오버
      document.querySelectorAll('[data-pc-shape]').forEach(chip => {
        chip.onclick = () => {
          const shape = chip.getAttribute('data-pc-shape');
          this._closeAllPenchatPopovers();
          this._isPenchatSwipeMode = false;
          this._lastPenchatInkTool = 'shapes';
          if (this._isPenchatPanMode) {
            this.setPenchatPanMode(false);
          }
          const origBtnMap = {
            line: 'btnShapePopLine',
            arc: 'btnShapePopArc',
            rect: 'btnShapePopRect',
            circle: 'btnShapePopCircle',
            triangle: 'btnShapePopTriangle'
          };
          const origBtn = document.getElementById(origBtnMap[shape]);
          if (origBtn) origBtn.click();
          document.querySelectorAll('[data-pc-tool]').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-pc-tool') === 'shapes');
          });
        };
      });

      // 컬러 도트 (스튜디오 전용 [data-pc-color] 한정)
      document.querySelectorAll('.pc-color-dot[data-pc-color]').forEach(dot => {
        dot.onclick = () => {
          const c = dot.getAttribute('data-pc-color');
          this._applyPenchatInkColor(c);
          if (this._isPenchatPanMode || this._isPenchatSwipeMode || this.activeInkTool === 'eraser' || this.activeInkTool === 'laser') {
            this._selectPenchatTool('pen');
          }
        };
      });

      // Undo / Redo / Clear
      document.getElementById('btnPcUndo').onclick = () => {
        if (typeof this.undo === 'function') this.undo();
        this.syncPenchatTopBarState();
        this.refreshPenchatThumbnails();
      };
      document.getElementById('btnPcRedo').onclick = () => {
        if (typeof this.redo === 'function') this.redo();
        this.syncPenchatTopBarState();
        this.refreshPenchatThumbnails();
      };
      document.getElementById('btnPcClearInk').onclick = () => {
        const btnClear = document.getElementById('btnInkClearAll');
        if (btnClear) btnClear.click();
        this.refreshPenchatThumbnails();
      };

      // 페이지 썸네일 바(가로: 좌측 세로 레일 / 세로: 상단 3단) 접기·펼치기 토글
      document.getElementById('btnPcThumbToggle').onclick = () => {
        const nextOpen = !document.body.classList.contains('pc-thumbs-open');
        this._penchatManualThumbPref = nextOpen;
        document.body.classList.toggle('pc-thumbs-open', nextOpen);
        requestAnimationFrame(() => this._relayoutCanvasForPenchatChrome());
      };

      // 🤚 엄지 클러치 (Hold-to-Pan Virtual Spacebar) 바인딩
      this._bindPenchatThumbClutch();

      const scheduleRelayout = (delayMs = 60) => {
        this._syncPenchatChromeTopVar();
        if (this._pcResizeTimer) clearTimeout(this._pcResizeTimer);
        this._pcResizeTimer = setTimeout(() => {
          this._relayoutCanvasForPenchatChrome();
          this._clampPenchatFinishHubPos();
        }, delayMs);
      };

      window.addEventListener('resize', () => scheduleRelayout(45));
      window.addEventListener('orientationchange', () => {
        scheduleRelayout(35);
        setTimeout(() => this._relayoutCanvasForPenchatChrome(), 220);
      });
      if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
        window.visualViewport.addEventListener('resize', () => scheduleRelayout(45), { passive: true });
      }
      const topChromeEl = document.getElementById('penchatTopChrome');
      if (topChromeEl && typeof ResizeObserver === 'function') {
        this._pcTopChromeRO = new ResizeObserver(() => {
          const prevTop = this._lastPenchatChromeBottomPx;
          const prevLeft = this._lastPenchatChromeLeftPx;
          const nextTop = this._syncPenchatChromeTopVar();
          if ((nextTop > 20 && nextTop !== prevTop) || this._lastPenchatChromeLeftPx !== prevLeft) {
            requestAnimationFrame(() => this._relayoutCanvasForPenchatChrome());
          }
        });
        this._pcTopChromeRO.observe(topChromeEl);
        const tbEl = document.getElementById('penchatThumbBar');
        if (tbEl) this._pcTopChromeRO.observe(tbEl);
      }
    }

    _getPenchatToggleSafeBounds(dock) {
      const vw = Math.max(280, window.innerWidth || document.documentElement.clientWidth || 360);
      const vh = Math.max(260, window.innerHeight || document.documentElement.clientHeight || 640);
      const chromeEl = document.getElementById('penchatTopChrome');
      const chromeBottom = (chromeEl && chromeEl.offsetHeight > 0)
        ? chromeEl.getBoundingClientRect().bottom
        : (this._lastPenchatChromeBottomPx || (this._isPenchatLandscapeLayout ? 46 : (document.body.classList.contains('pc-thumbs-open') ? 148 : 90)));
      const effLeft = this._lastPenchatChromeLeftPx || 0;
      const btnEl = document.getElementById('btnPenchatPanClutch');
      const btnW = (btnEl && btnEl.offsetWidth > 0) ? btnEl.offsetWidth : 50;
      const dockH = (dock && dock.offsetHeight > 0) ? dock.offsetHeight : 50;
      const minLeft = effLeft + 10;
      const maxLeft = Math.max(minLeft, vw - btnW - 10);
      const minTop = Math.max(10, Math.round(chromeBottom + 10));
      const maxTop = Math.max(minTop, vh - dockH - 14);
      return { vw, vh, effLeft, minLeft, maxLeft, minTop, maxTop };
    }

    _applyPenchatToggleDockPos(leftPx, topPx, saveToStorage = false) {
      const dock = document.getElementById('penchatPanClutchDock');
      if (!dock) return;
      const b = this._getPenchatToggleSafeBounds(dock);
      const clampedLeft = Math.round(Math.min(b.maxLeft, Math.max(b.minLeft, leftPx)));
      const clampedTop = Math.round(Math.min(b.maxTop, Math.max(b.minTop, topPx)));
      dock.style.left = `${clampedLeft}px`;
      dock.style.top = `${clampedTop}px`;
      dock.style.right = 'auto';
      dock.style.bottom = 'auto';
      const isRightHalf = clampedLeft > (b.effLeft + (b.vw - b.effLeft) * 0.5);
      dock.classList.toggle('is-right-half', isRightHalf);
      this._penchatTogglePos = {
        left: clampedLeft,
        stageLeftGap: Math.max(10, clampedLeft - b.effLeft),
        top: clampedTop,
        xRatio: b.vw > 0 ? (clampedLeft / b.vw) : 0,
        yRatio: b.vh > 0 ? (clampedTop / b.vh) : 0.24
      };
      if (saveToStorage) {
        try {
          if (window.localStorage) {
            window.localStorage.setItem('penchat_pan_toggle_pos_v2', JSON.stringify(this._penchatTogglePos));
          }
        } catch (_) { }
      }
    }

    _clampPenchatToggleDockPos() {
      const dock = document.getElementById('penchatPanClutchDock');
      if (!dock) return;
      const b = this._getPenchatToggleSafeBounds(dock);
      if (this._penchatTogglePos && typeof this._penchatTogglePos.xRatio === 'number') {
        const stageGap = (typeof this._penchatTogglePos.stageLeftGap === 'number')
          ? this._penchatTogglePos.stageLeftGap
          : Math.max(10, (this._penchatTogglePos.left || 14));
        const targetLeft = (this._penchatTogglePos.xRatio > 0.5)
          ? Math.round(this._penchatTogglePos.xRatio * b.vw)
          : (b.effLeft + stageGap);
        const targetTop = Math.round(this._penchatTogglePos.yRatio * b.vh);
        this._applyPenchatToggleDockPos(targetLeft, targetTop, false);
      } else {
        const defaultTop = Math.max(b.minTop + 8, Math.round(b.vh * 0.24));
        this._applyPenchatToggleDockPos(b.effLeft + 14, defaultTop, false);
      }
    }

    _bindPenchatThumbClutch() {
      const dock = document.getElementById('penchatPanClutchDock');
      const btnToggle = document.getElementById('btnPenchatPanClutch');
      const btnFit = document.getElementById('btnPenchatResetFit');
      const btnFitWidth = document.getElementById('btnPenchatFitWidth');
      if (!dock || !btnToggle) return;

      if (!this._penchatClutchPointerIds) {
        this._penchatClutchPointerIds = new Set();
      }

      let restored = false;
      try {
        const raw = window.localStorage && window.localStorage.getItem('penchat_pan_toggle_pos_v2');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed.left === 'number' && typeof parsed.top === 'number') {
            this._penchatTogglePos = parsed;
            requestAnimationFrame(() => this._clampPenchatToggleDockPos());
            restored = true;
          }
        }
      } catch (_) { }
      if (!restored) {
        requestAnimationFrame(() => {
          const b = this._getPenchatToggleSafeBounds(dock);
          const defaultTop = Math.max(b.minTop + 8, Math.round(b.vh * 0.24));
          this._applyPenchatToggleDockPos(b.effLeft + 14, defaultTop, false);
        });
      }

      if (btnFit) {
        btnFit.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.resetPenchatViewportFit();
        };
      }

      if (btnFitWidth) {
        btnFitWidth.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.fitPenchatViewportWidth();
        };
      }

      let dragCtx = null;

      const clearHoldTimer = () => {
        if (dragCtx && dragCtx.holdTimer) {
          clearTimeout(dragCtx.holdTimer);
          dragCtx.holdTimer = null;
        }
      };

      const onPointerDown = (e) => {
        if (e.button !== undefined && e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.cancelable !== false) e.preventDefault();
        e.stopPropagation();
        this._closeAllPenchatPopovers();

        if (e.pointerId !== undefined) {
          this._penchatClutchPointerIds.add(e.pointerId);
          if (typeof btnToggle.setPointerCapture === 'function') {
            try { btnToggle.setPointerCapture(e.pointerId); } catch (_) { }
          }
        }

        const rect = dock.getBoundingClientRect();
        clearHoldTimer();
        dragCtx = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: rect.left,
          origTop: rect.top,
          isRepositioning: false,
          holdTimer: setTimeout(() => {
            if (!dragCtx) return;
            dragCtx.isRepositioning = true;
            dock.classList.add('is-repositioning');
            if (navigator.vibrate) {
              try { navigator.vibrate(14); } catch (_) { }
            }
          }, 280)
        };
      };

      const onPointerMove = (e) => {
        if (!dragCtx || (e.pointerId !== undefined && dragCtx.pointerId !== undefined && e.pointerId !== dragCtx.pointerId)) {
          return;
        }
        if (e.cancelable !== false) e.preventDefault();
        const dx = e.clientX - dragCtx.startX;
        const dy = e.clientY - dragCtx.startY;
        const dist = Math.hypot(dx, dy);

        if (!dragCtx.isRepositioning && dist >= 20) {
          clearHoldTimer();
          dragCtx.isRepositioning = true;
          dock.classList.add('is-repositioning');
        }

        if (dragCtx.isRepositioning) {
          this._applyPenchatToggleDockPos(dragCtx.origLeft + dx, dragCtx.origTop + dy, false);
        }
      };

      const finishGesture = (e, isCancel = false) => {
        if (e && e.pointerId !== undefined) {
          this._penchatClutchPointerIds.delete(e.pointerId);
          if (typeof btnToggle.releasePointerCapture === 'function') {
            try { btnToggle.releasePointerCapture(e.pointerId); } catch (_) { }
          }
        }
        if (!dragCtx) return;
        if (e && e.pointerId !== undefined && dragCtx.pointerId !== undefined && e.pointerId !== dragCtx.pointerId) {
          return;
        }

        const wasRepositioning = dragCtx.isRepositioning;
        const dx = e ? (e.clientX - dragCtx.startX) : 0;
        const dy = e ? (e.clientY - dragCtx.startY) : 0;
        const origLeft = dragCtx.origLeft;
        const origTop = dragCtx.origTop;

        clearHoldTimer();
        dragCtx = null;
        dock.classList.remove('is-repositioning');

        if (wasRepositioning) {
          this._applyPenchatToggleDockPos(origLeft + dx, origTop + dy, true);
          return;
        }

        if (!isCancel) {
          if (navigator.vibrate) {
            try { navigator.vibrate(5); } catch (_) { }
          }
          this.togglePenchatPanMode();
        }
      };

      btnToggle.addEventListener('pointerdown', onPointerDown, { passive: false });
      btnToggle.addEventListener('pointermove', onPointerMove, { passive: false });
      btnToggle.addEventListener('pointerup', (e) => finishGesture(e, false));
      btnToggle.addEventListener('pointercancel', (e) => finishGesture(e, true));
      btnToggle.addEventListener('lostpointercapture', (e) => finishGesture(e, true));
      btnToggle.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    _bindPenchatCanvasSwipeAndGuideDismiss() {
      const cv = this.canvas || document.getElementById('graphCanvas');
      if (!cv) return;

      let swipeStart = null;
      const activeTouchPts = new Map();

      cv.addEventListener('pointerdown', (e) => {
        this._closeAllPenchatPopovers();
        this.dismissPenchatEmptyGuide();

        if (e.pointerType === 'touch') {
          activeTouchPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }

        const isDefaultZoom = (Math.abs((this.zoomLevel || 1) - 1) < 0.05) && (Math.abs((this.boardZoom || 1) - 1) < 0.05);
        // 페이지 좌우 스와이프는 상단 [👆 스와이프] 도구가 명시적으로 선택된 경우에만 발동 (클러치 이동·2손가락 패닝과 충돌 0%)
        if (this._isPenchatSwipeMode && !this._isPenchatClutchHeld && !this.isSpacePressed && isDefaultZoom && activeTouchPts.size <= 1) {
          swipeStart = { x: e.clientX, y: e.clientY, t: performance.now(), mode: '1f' };
        } else {
          swipeStart = null;
        }
      }, { capture: true });

      const finishPointer = (e) => {
        if (swipeStart && this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides) && this.lessonPlaylistSlides.length > 1) {
          let endX = e.clientX;
          let endY = e.clientY;
          let pinchChanged = false;
          if (swipeStart.mode === '2f' && activeTouchPts.size >= 2) {
            const pts = Array.from(activeTouchPts.values());
            endX = (pts[0].x + pts[1].x) / 2;
            endY = (pts[0].y + pts[1].y) / 2;
            const endDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
            if (swipeStart.initDist > 10 && Math.abs(endDist - swipeStart.initDist) > 36) {
              pinchChanged = true;
            }
          }
          const dx = endX - swipeStart.x;
          const dy = endY - swipeStart.y;
          const dt = performance.now() - swipeStart.t;
          if (!pinchChanged && dt < 650 && Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
            const nextIdx = (dx < 0)
              ? (this.lessonPlaylistIndex + 1)
              : (this.lessonPlaylistIndex - 1);
            if (nextIdx >= 0 && nextIdx < this.lessonPlaylistSlides.length) {
              this.jumpToPlaylistSlide(nextIdx);
            }
          }
        }
        activeTouchPts.delete(e.pointerId);
        if (activeTouchPts.size === 0) swipeStart = null;

        // 획 완료 후 상단 실시간 미니 썸네일 및 Undo 버튼 상태 즉시 갱신
        setTimeout(() => {
          this.syncPenchatTopBarState();
          this.refreshPenchatThumbnails();
          this.syncPenchatEmptyGuideUI();
        }, 20);
      };

      cv.addEventListener('pointermove', (e) => {
        if (activeTouchPts.has(e.pointerId)) {
          activeTouchPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }
      }, { capture: true, passive: true });
      cv.addEventListener('pointerup', finishPointer, { capture: true });
      cv.addEventListener('pointercancel', finishPointer, { capture: true });
    }

    // =========================================================================
    // 9. [☰ 메뉴 ➔ 앱 설치] 기기·브라우저 정밀 감지 & 원클릭 설치 / 아이패드 포인팅 가이드
    // =========================================================================
    _isPenchatRunningStandalone() {
      if (typeof window === 'undefined') return false;
      if (window.__penchatPwaInstalled || this._pwaAppInstalledSession) return true;
      try {
        if (window.navigator && window.navigator.standalone === true) return true;
        if (window.matchMedia) {
          if (window.matchMedia('(display-mode: standalone)').matches) return true;
          if (window.matchMedia('(display-mode: window-controls-overlay)').matches) return true;
        }
        if (typeof document !== 'undefined' && typeof document.referrer === 'string' && document.referrer.startsWith('android-app://')) {
          return true;
        }
      } catch (_) { }
      return false;
    }

    _detectPenchatPwaPlatform() {
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      const maxTouch = (typeof navigator !== 'undefined' && Number(navigator.maxTouchPoints)) || 0;
      const isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && maxTouch > 1);
      const isIPhone = !isIPad && /iPhone|iPod/i.test(ua);
      const isAndroid = /Android/i.test(ua);
      const isInApp = /KAKAOTALK|Instagram|NAVER\(inapp|Line\/|FBAN|FBAV|DaumApps/i.test(ua);
      const isKakao = /KAKAOTALK/i.test(ua);
      const isMacSafari = !isIPad && !isIPhone && /Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Whale/i.test(ua);

      if (isInApp) {
        return { kind: (isIPad || isIPhone) ? 'inapp-ios' : 'inapp-android', isIPad, isIPhone, isAndroid, isKakao };
      }
      if (isIPad) return { kind: 'ipad', isIPad: true, isIPhone: false, isAndroid: false, isKakao: false };
      if (isIPhone) return { kind: 'iphone', isIPad: false, isIPhone: true, isAndroid: false, isKakao: false };
      if (isAndroid) return { kind: 'android', isIPad: false, isIPhone: false, isAndroid: true, isKakao: false };
      if (isMacSafari) return { kind: 'mac-safari', isIPad: false, isIPhone: false, isAndroid: false, isKakao: false };
      return { kind: 'desktop', isIPad: false, isIPhone: false, isAndroid: false, isKakao: false };
    }

    syncPenchatPwaInstallMenuUI() {
      if (typeof document === 'undefined') return;
      const sep = document.getElementById('sepPcMenuInstallApp');
      const btn = document.getElementById('btnPcMenuInstallApp');
      const hint = document.getElementById('lblPcMenuInstallHint');
      if (!btn) return;

      const hideInstall = this._isPenchatRunningStandalone();
      if (sep) sep.style.display = hideInstall ? 'none' : '';
      btn.style.display = hideInstall ? 'none' : '';
      if (hideInstall) return;

      if (hint) {
        const pf = this._detectPenchatPwaPlatform();
        if (pf.isIPad || pf.isIPhone || pf.isAndroid) {
          hint.textContent = '홈 화면';
        } else if (pf.kind === 'mac-safari') {
          hint.textContent = 'Dock';
        } else {
          hint.textContent = '바탕화면';
        }
      }
    }

    _initPenchatPwaInstallController() {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      this.syncPenchatPwaInstallMenuUI();

      window.addEventListener('penchat:pwa-prompt-ready', () => this.syncPenchatPwaInstallMenuUI());
      window.addEventListener('penchat:pwa-installed', () => {
        this._pwaAppInstalledSession = true;
        this.closePenchatPwaInstallModal();
        this.syncPenchatPwaInstallMenuUI();
        if (typeof this.showToast === 'function') {
          this.showToast('Penchat 앱 설치가 완료되었습니다.');
        }
      });

      try {
        if (window.matchMedia) {
          const mq = window.matchMedia('(display-mode: standalone)');
          if (mq && typeof mq.addEventListener === 'function') {
            mq.addEventListener('change', () => this.syncPenchatPwaInstallMenuUI());
          }
        }
      } catch (_) { }

      const modal = document.getElementById('penchatPwaInstallModal');
      const btnClose = document.getElementById('btnClosePcPwaGuide');
      if (btnClose) {
        btnClose.onclick = () => this.closePenchatPwaInstallModal();
      }
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) this.closePenchatPwaInstallModal();
        });
      }
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
          this.closePenchatPwaInstallModal();
        }
      });
    }

    closePenchatPwaInstallModal() {
      const modal = document.getElementById('penchatPwaInstallModal');
      if (modal) {
        modal.classList.remove('is-open', 'mode-ipad', 'mode-iphone');
      }
    }

    async handlePenchatInstallAppClick() {
      this._closeAllPenchatPopovers();
      if (this._isPenchatRunningStandalone()) {
        this.syncPenchatPwaInstallMenuUI();
        return;
      }

      // 1) Chrome / Edge / Samsung Internet 등 beforeinstallprompt 원클릭 설치 지원 브라우저
      const deferred = (typeof window !== 'undefined') ? window.__penchatDeferredInstallPrompt : null;
      if (deferred && typeof deferred.prompt === 'function') {
        try {
          window.__penchatDeferredInstallPrompt = null;
          await deferred.prompt();
          const choice = deferred.userChoice ? await deferred.userChoice : null;
          if (choice && choice.outcome === 'accepted') {
            this._pwaAppInstalledSession = true;
            this.syncPenchatPwaInstallMenuUI();
          }
          return;
        } catch (_) { }
      }

      // 2) 아이패드 / 아이폰 / 인앱 브라우저 / 데스크톱 폴백 맞춤 비주얼 가이드 표시
      this._openPenchatPwaInstallGuideModal();
    }

    _openPenchatPwaInstallGuideModal() {
      const modal = document.getElementById('penchatPwaInstallModal');
      const titleEl = document.getElementById('lblPcPwaGuideTitle');
      const subEl = document.getElementById('lblPcPwaGuideSub');
      const stepsEl = document.getElementById('boxPcPwaGuideSteps');
      const actionsEl = document.getElementById('boxPcPwaGuideActions');
      const topArrowLbl = document.getElementById('lblPcPwaTopArrow');
      if (!modal || !titleEl || !subEl || !stepsEl || !actionsEl) return;

      modal.className = 'is-open';
      const pf = this._detectPenchatPwaPlatform();

      const shareSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';
      const addBoxSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>';
      const installMonitorSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 7v6"/><path d="m9.5 10.5 2.5 2.5 2.5-2.5"/><line x1="8" y1="21" x2="16" y2="21"/></svg>';

      actionsEl.innerHTML = '';

      const appendCopyUrlBtn = (label = '주소 복사') => {
        const btnCopy = document.createElement('button');
        btnCopy.type = 'button';
        btnCopy.className = 'pc-pwa-btn-sec';
        btnCopy.textContent = label;
        btnCopy.onclick = async () => {
          const targetUrl = 'https://penchat.net/';
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(targetUrl);
            }
          } catch (_) { }
          if (typeof this.showToast === 'function') {
            this.showToast('penchat.net 주소가 복사되었습니다.');
          }
        };
        actionsEl.appendChild(btnCopy);
      };

      const appendConfirmBtn = (label = '확인') => {
        const btnOk = document.createElement('button');
        btnOk.type = 'button';
        btnOk.className = 'pc-pwa-btn-pri';
        btnOk.textContent = label;
        btnOk.onclick = () => this.closePenchatPwaInstallModal();
        actionsEl.appendChild(btnOk);
      };

      if (pf.kind === 'ipad') {
        modal.classList.add('mode-ipad');
        if (topArrowLbl) topArrowLbl.textContent = '바로 위 주소창 옆 공유 아이콘을 눌러주세요';
        titleEl.textContent = '아이패드 홈 화면에 앱 추가';
        subEl.textContent = '주소창 없이 100% 넓은 풀화면 필기 앱으로 실행됩니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>우측 상단 주소창 옆 <span class="pc-pwa-inline-chip">${shareSvg} 공유</span> 아이콘을 누릅니다.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span>메뉴에서 <span class="pc-pwa-inline-chip">${addBoxSvg} 홈 화면에 추가</span> ➔ <strong>추가</strong>를 누르면 완료!</span>
          </div>
        `;
        appendConfirmBtn();
        return;
      }

      if (pf.kind === 'iphone') {
        modal.classList.add('mode-iphone');
        titleEl.textContent = '아이폰 홈 화면에 앱 추가';
        subEl.textContent = '홈 화면 아이콘으로 1초 만에 풀화면으로 열 수 있습니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>Safari 주소창 바의 <span class="pc-pwa-inline-chip">${shareSvg} 공유</span> 아이콘을 누릅니다.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span>메뉴 아래쪽 <span class="pc-pwa-inline-chip">${addBoxSvg} 홈 화면에 추가</span> ➔ <strong>추가</strong>를 누르면 완료!</span>
          </div>
        `;
        appendConfirmBtn();
        return;
      }

      if (pf.kind === 'inapp-android') {
        titleEl.textContent = '외부 브라우저(Chrome)로 열기';
        subEl.textContent = '메신저 내부 창에서는 홈 화면 앱 설치가 제한됩니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>아래 <strong>Chrome으로 열기</strong>를 누르면 외부 브라우저로 바로 이동합니다.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span>이동한 창에서 다시 <strong>[☰ 메뉴 ➔ 앱 설치]</strong>를 눌러주세요.</span>
          </div>
        `;
        appendCopyUrlBtn();
        const btnExt = document.createElement('button');
        btnExt.type = 'button';
        btnExt.className = 'pc-pwa-btn-pri';
        btnExt.textContent = 'Chrome으로 열기 ↗';
        btnExt.onclick = () => {
          const cleanUrl = 'https://penchat.net/';
          if (pf.isKakao) {
            window.location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(cleanUrl)}`;
          } else {
            window.location.href = 'intent://penchat.net/#Intent;scheme=https;package=com.android.chrome;end';
          }
        };
        actionsEl.appendChild(btnExt);
        return;
      }

      if (pf.kind === 'inapp-ios') {
        titleEl.textContent = 'Safari 브라우저에서 열어주세요';
        subEl.textContent = '메신저 내부 창에서는 홈 화면에 추가 메뉴가 숨겨져 있습니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>화면 구석의 공유 메뉴에서 <strong>[Safari로 열기]</strong>(또는 기본 브라우저로 열기)를 먼저 눌러주세요.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span>Safari에서 열리면 <span class="pc-pwa-inline-chip">${shareSvg} 공유</span> ➔ <span class="pc-pwa-inline-chip">${addBoxSvg} 홈 화면에 추가</span>를 누르면 완료!</span>
          </div>
        `;
        appendCopyUrlBtn();
        appendConfirmBtn();
        return;
      }

      if (pf.kind === 'mac-safari') {
        modal.classList.add('mode-ipad');
        if (topArrowLbl) topArrowLbl.textContent = '우측 상단 Safari 공유 아이콘을 눌러주세요';
        titleEl.textContent = 'Mac Dock에 앱 추가';
        subEl.textContent = '독립된 전용 앱 창으로 언제든 바로 실행됩니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>Safari 우측 상단 <span class="pc-pwa-inline-chip">${shareSvg} 공유</span> 버튼(또는 상단 <strong>파일</strong> 메뉴)을 누릅니다.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span><strong>[Dock에 추가]</strong>를 선택하면 독립 앱으로 설치됩니다.</span>
          </div>
        `;
        appendConfirmBtn();
        return;
      }

      if (pf.kind === 'android') {
        titleEl.textContent = '홈 화면에 앱 설치';
        subEl.textContent = '홈 화면에 Penchat 앱 아이콘이 생성됩니다';
        stepsEl.innerHTML = `
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">1</span>
            <span>브라우저 우측 상단(또는 하단) 메뉴 <strong>[⋮]</strong> 또는 <strong>[≡]</strong> 버튼을 누릅니다.</span>
          </div>
          <div class="pc-pwa-step-row">
            <span class="pc-pwa-step-num">2</span>
            <span><strong>[앱 설치]</strong> 또는 <strong>[홈 화면에 추가]</strong>를 선택하면 완료됩니다.</span>
          </div>
        `;
        appendConfirmBtn();
        return;
      }

      // 데스크톱 브라우저 폴백 (이미 설치된 상태거나 시크릿 모드 / Firefox 등)
      titleEl.textContent = 'PC 바탕화면에 앱 설치';
      subEl.textContent = '주소창 없이 독립된 풀화면 앱으로 실행됩니다';
      stepsEl.innerHTML = `
        <div class="pc-pwa-step-row">
          <span class="pc-pwa-step-num">1</span>
          <span>브라우저 주소창 우측 끝의 <span class="pc-pwa-inline-chip">${installMonitorSvg} 앱 설치</span> (이미 설치된 경우 <strong>앱에서 열기</strong>) 아이콘을 클릭하세요.</span>
        </div>
        <div class="pc-pwa-step-row">
          <span class="pc-pwa-step-num">2</span>
          <span>아이콘이 안 보이면 우측 상단 <strong>[⋮ 메뉴 ➔ 전송, 저장, 공유 ➔ 페이지를 앱으로 설치]</strong>에서 설치할 수 있습니다.</span>
        </div>
      `;
      appendConfirmBtn();
    }

  }.prototype);

  delete _desc.constructor;
  Object.defineProperties(GraphApp.prototype, _desc);

  const bootPenchatOnReady = () => {
    if (typeof window !== 'undefined' && window.graphApp && typeof window.graphApp.initPenchatStudio === 'function') {
      window.graphApp.initPenchatStudio();
    }
  };
  if (typeof document !== 'undefined' && document.readyState !== 'loading') {
    setTimeout(bootPenchatOnReady, 0);
  } else if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', bootPenchatOnReady);
  }
}
