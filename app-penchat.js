/**
 * Penchat v2.0 — Mobile & Tablet Zero-Friction Studio Adapter (app-penchat.js)
 * - 3-Tier Top Chrome: [1] Action & 2 Main Weapons Bar + [2] Top Fixed Ink Bar + [3] Live Visual Page Thumbnail Bar
 * - 100% Full-Fit Unclipped Stage for Photos, Camera, Clipboard, Screen Capture & PDFs
 * - One-Take Continuous Multi-Page Recording & 120Hz PLL Seamless Multi-Page Replay
 * - 0.001s Synchronous Clipboard Link Copy on [중단·링크복사] & [실시간 공유]
 */
{
  const PENCHAT_DEFAULT_COLOR = '#dc2626';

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
  const _origGetPillSideMargin = GraphApp.prototype._getPillRemoteSideMarginPx;
  const _origResolvePillPx = GraphApp.prototype._resolvePillRemoteDomPx;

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
      this._lastPenchatChromeBottomPx = null;
      this._lastPenchatChromeLeftPx = 0;
      this._isPenchatLandscapeLayout = null;
      this._isPenchatFloatingStudio = null;
      this._penchatBlankBoardStarted = false;
      this._penchatManualThumbPref = null;
      this._oneTakeSession = null;
      this._penchatPreIssuedShortId = '';

      this._injectPenchatDOM();
      this._enhancePenchatMiniRemoteAndInkBar();
      this._syncPenchatChromeTopVar();
      this._bindPenchatEvents();
      this._bindPenchatCanvasSwipeAndGuideDismiss();

      // 공유 뷰어(?s=...) 또는 실시간 시청자(?live=...) 링크로 진입한 경우 초기 보드 리셋 생략
      const isSharedViewerBoot = Boolean(
        document.documentElement.classList.contains('shared-viewer-booting') ||
        this._isStudentLiveViewerActive ||
        (typeof this._isSharedUrlViewActive === 'function' && this._isSharedUrlViewActive())
      );

      if (!isSharedViewerBoot) {
        if (!this.isGraphCovered && typeof this.enterBoardMode === 'function') {
          this.enterBoardMode();
        }
        this.isGraphCovered = true;
        this.showAxes = false;
        if (typeof this.updateAxesUI === 'function') this.updateAxesUI();
        if (!this.isInkMode && typeof this.toggleInkMode === 'function') {
          this.toggleInkMode(true);
        }
        this.setActiveInkTool('pen');
        this._applyPenchatInkColor(PENCHAT_DEFAULT_COLOR);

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
        this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
      }
      return changed;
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
      this._penchatIsWidthFitted = false;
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
      const res = _origSetActiveInkTool ? _origSetActiveInkTool.apply(this, arguments) : undefined;
      if (this._isPenchatMode && typeof document !== 'undefined' && document.body) {
        const isSelectPan = (tool === 'select');
        this._isPenchatPanMode = isSelectPan;
        document.body.classList.toggle('pc-pan-mode-active', isSelectPan);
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

    _getPillRemoteSideMarginPx() {
      if (this._isPenchatMode) {
        return 14;
      }
      return _origGetPillSideMargin ? _origGetPillSideMargin.apply(this, arguments) : 58;
    }

    _resolvePillRemoteDomPx(pos = this.pillRemotePos, remoteEl = null) {
      if (!this._isPenchatMode || typeof _origResolvePillPx !== 'function') {
        return _origResolvePillPx ? _origResolvePillPx.apply(this, arguments) : { left: 16, top: 66 };
      }
      const el = remoteEl || (typeof document !== 'undefined' ? document.getElementById('quickPillRemote') : null);
      const vw = Math.max(320, (typeof window !== 'undefined' && window.innerWidth) || 1440);
      const topGuard = (typeof this._getIosTopGuardPx === 'function') ? this._getIosTopGuardPx() : 0;
      const rect = (el && el.style.display !== 'none' && typeof el.getBoundingClientRect === 'function')
        ? el.getBoundingClientRect()
        : null;
      const pillW = Math.max(84, (rect && rect.width > 20 ? rect.width : 0) || (el && el.offsetWidth > 20 ? el.offsetWidth : 0) || 96);
      const effLeft = this._lastPenchatChromeLeftPx || 0;
      const minL = effLeft + 14;
      const maxL = Math.max(minL, vw - pillW - 14);

      const validPos = (typeof this._sanitizePillRemotePos === 'function') ? this._sanitizePillRemotePos(pos) : null;
      if (!validPos) {
        return {
          left: Math.round(Math.max(minL, vw - pillW - 16)),
          top: Math.round(topGuard + 66)
        };
      }
      const base = _origResolvePillPx.call(this, pos, remoteEl);
      return {
        left: Math.round(Math.max(minL, Math.min(maxL, base.left))),
        top: Math.max(12 + topGuard, base.top)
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

        // 우상단 [✕ 닫기] 버튼을 [⌃ 모듈 한 번에 접기/펼치기]로 교체 (우측 아이콘바 없는 Penchat에서 리모컨 분실 원천 차단)
        const btnPillClose = document.getElementById('btnPillClose');
        if (btnPillClose) {
          btnPillClose.title = '모듈 한 번에 접기 / 펼치기';
          btnPillClose.innerHTML = '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
          btnPillClose.onclick = (e) => {
            e.stopPropagation();
            if (!this.pillModules) return;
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
                this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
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
        this._fitPdfBoardToCurrentViewport({ forceResetFit: true });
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

    triggerPenchatPdfPicker() {
      this.triggerPenchatFileOpen();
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
      this.syncPenchatEmptyGuideUI();
      if (typeof this.render === 'function') this.render();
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

      // 1) [0.001초 동기 제스처]: 모바일 Safari 클립보드 차단을 막기 위해 선발급된 링크를 즉시 클립보드에 복사!
      const shortId = (this._penchatPreIssuedShortId && /^s[a-z0-9]{10,32}$/.test(this._penchatPreIssuedShortId))
        ? this._penchatPreIssuedShortId
        : ('s' + this._generateSecureRandomAlphaNum(12));
      this._penchatPreIssuedShortId = '';
      const shareUrl = `${this.getPublicShareBaseUrl()}?s=${shortId}`;

      let copied = false;
      if (typeof this._copyTextToClipboardReliable === 'function') {
        copied = await this._copyTextToClipboardReliable(shareUrl).catch(() => false);
      } else if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        copied = await navigator.clipboard.writeText(shareUrl).then(() => true, () => false);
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
        subMeta: `${shareUrl.replace(/^https?:\/\//i, '')} · 잠시만 기다려 주세요`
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

      // 4) Firestore 클라우드 업로드 (0번 슬라이드에만 오디오 바이너리를 담아 용량 중복 0%!)
      const slidesRef = this.lessonPlaylistSlides;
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

      let uploadedId = null;
      try {
        uploadedId = await this.createCloudSharePackage('all', null, { preIssuedShortId: shortId });
      } finally {
        tempDetached.forEach(item => {
          item.aud.audioDataUrl = item.url;
          item.aud.audioSegments = item.segs;
        });
        this._bindInMemoryOneTakeAudioRefs(this.lessonPlaylistSlides);
        const curSl = this.lessonPlaylistSlides[this.lessonPlaylistIndex || 0];
        if (curSl && curSl.audioSyncData) {
          this.audioSyncData = curSl.audioSyncData;
        }
      }

      if (uploadedId) {
        const finalUrl = `${this.getPublicShareBaseUrl()}?s=${uploadedId}`;
        if (uploadedId !== shortId && typeof this._copyTextToClipboardReliable === 'function') {
          await this._copyTextToClipboardReliable(finalUrl).catch(() => false);
        }
        const durSec = Math.max(1, Math.round(((this.audioSyncData && this.audioSyncData.durationMs) || 1000) / 1000));
        this.showPenchatInstantLinkBanner({
          mode: 'recorded',
          url: finalUrl,
          title: '녹화 완료 · 공유 링크가 자동 복사되었습니다',
          subMeta: `${finalUrl.replace(/^https?:\/\//i, '')} · ${slidesRef.length}페이지 원테이크 (${durSec}초)`
        });
      } else {
        this.hidePenchatInstantLinkBanner();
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
      }
    }

    async enterAudioLectureFromViewer(slideIdx = 0, mode = 'video', startMs = null) {
      if (startMs === null && this._viewerPkg && Array.isArray(this._viewerPkg.playlistSlides)) {
        const sl0 = this._viewerPkg.playlistSlides[0];
        const slCur = this._viewerPkg.playlistSlides[slideIdx];
        const pTimeline = (slCur && slCur.audioSyncData && slCur.audioSyncData.oneTakePageTimeline) ||
          (sl0 && sl0.audioSyncData && sl0.audioSyncData.oneTakePageTimeline);
        if (Array.isArray(pTimeline) && slideIdx > 0) {
          const hitEv = pTimeline.find(ev => ev && ev.slideIdx === slideIdx);
          if (hitEv && typeof hitEv.t === 'number') {
            startMs = hitEv.t;
          }
        }
      }
      return _origEnterAudioFromViewer.call(this, slideIdx, mode, startMs);
    }

    // =========================================================================
    // 4. 정적 필기 노트 원클릭 공유 & 실시간 공유 종료 후 다시보기 링크 연동
    // =========================================================================
    async copyStaticPenchatNoteLink() {
      this._closeAllPenchatPopovers();
      const shortId = 's' + this._generateSecureRandomAlphaNum(12);
      const shareUrl = `${this.getPublicShareBaseUrl()}?s=${shortId}`;
      let copied = false;
      if (typeof this._copyTextToClipboardReliable === 'function') {
        copied = await this._copyTextToClipboardReliable(shareUrl).catch(() => false);
      }
      this.showPenchatInstantLinkBanner({
        mode: 'uploading',
        url: shareUrl,
        title: copied ? '링크 복사 완료 · 필기 노트를 업로드 중입니다...' : '필기 노트를 업로드 중입니다...',
        subMeta: shareUrl.replace(/^https?:\/\//i, '')
      });

      const uploadedId = await this.createCloudSharePackage('all', {
        includeProblem: true,
        includeGraph: true,
        includeInk: true,
        includeAudio: false
      }, { preIssuedShortId: shortId });

      if (uploadedId) {
        const finalUrl = `${this.getPublicShareBaseUrl()}?s=${uploadedId}`;
        const cnt = (this.isLessonPlaylistActive && Array.isArray(this.lessonPlaylistSlides))
          ? this.lessonPlaylistSlides.length
          : 1;
        this.showPenchatInstantLinkBanner({
          mode: 'static',
          url: finalUrl,
          title: '필기 노트 공유 링크가 복사되었습니다',
          subMeta: `${finalUrl.replace(/^https?:\/\//i, '')} · 전체 ${cnt}페이지 고화질 벡터 노트`
        });
      } else {
        this.hidePenchatInstantLinkBanner();
      }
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
        const vc = Number(this._liveViewerCount) || 0;
        liveLbl.textContent = this._liveIsRtdbReconnecting
          ? '재연결 중...'
          : (vc > 0 ? `LIVE · ${vc}명 시청` : 'LIVE · 대기중');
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

    showPenchatInstantLinkBanner({ mode, url, title, subMeta }) {
      const banner = document.getElementById('penchatInstantLinkBanner');
      if (!banner) return;
      document.getElementById('lblPcIlbTitle').textContent = title || '공유 링크가 복사되었습니다!';
      document.getElementById('lblPcIlbSub').textContent = subMeta || url || '';

      const actBox = document.getElementById('pcIlbActions');
      actBox.innerHTML = '';

      if (mode !== 'uploading' && url) {
        const btnShare = document.createElement('button');
        btnShare.type = 'button';
        btnShare.className = 'pc-ilb-btn is-primary-light';
        btnShare.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg><span>공유 · 전송하기</span>';
        btnShare.onclick = () => this.triggerPenchatNativeShare(url);
        actBox.appendChild(btnShare);

        if (mode === 'recorded') {
          const btnReplay = document.createElement('button');
          btnReplay.type = 'button';
          btnReplay.className = 'pc-ilb-btn';
          btnReplay.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>연속 녹화 재생해보기</span>';
          btnReplay.onclick = () => {
            this.hidePenchatInstantLinkBanner();
            if (this.isLessonPlaylistActive && this.lessonPlaylistIndex !== 0) {
              this.jumpToPlaylistSlide(0);
            }
            this.playAudioSync(0, 'video');
          };
          actBox.appendChild(btnReplay);
        }

        const btnRecopy = document.createElement('button');
        btnRecopy.type = 'button';
        btnRecopy.className = 'pc-ilb-btn';
        btnRecopy.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>재복사</span>';
        btnRecopy.onclick = async () => {
          if (typeof this._copyTextToClipboardReliable === 'function') {
            await this._copyTextToClipboardReliable(url).catch(() => false);
          }
          this.showToast('링크가 다시 복사되었습니다.', { important: true });
        };
        actBox.appendChild(btnRecopy);
      }

      banner.classList.add('show');
    }

    hidePenchatInstantLinkBanner() {
      const banner = document.getElementById('penchatInstantLinkBanner');
      if (banner) banner.classList.remove('show');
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
              <button type="button" class="pc-icon-btn" id="btnPcMenu" title="메뉴 · 보관함 · 환경 설정">
                <svg width="17.5" height="17.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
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
                <button type="button" class="pc-weapon-btn pc-weapon-rec" id="btnPcStartRec" title="원테이크 연속 녹화 시작 (중단 누르면 즉시 링크 복사)">
                  <span class="pc-rec-dot"></span>
                  <span>녹화</span>
                </button>

                <button type="button" class="pc-weapon-btn pc-weapon-live" id="btnPcStartLive" title="누르는 즉시 실시간 화면공유 시작 & 링크 자동 복사">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/></svg>
                  <span>화면공유</span>
                </button>

                <button type="button" class="pc-icon-btn" id="btnPcMoreShare" title="필기 링크 복사 · PNG 저장 · QR · PDF">
                  <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/></svg>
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

        <!-- 좌상단 [☰ 메뉴] 초간결 1줄 팝오버 -->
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
          </button>
          <div class="pc-pop-sep"></div>
          <button type="button" class="pc-pop-item" id="btnPcMenuBoardStyle">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span>
              <span>배경 · 펜 스타일</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMenuSettings">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg></span>
              <span>환경 설정</span>
            </span>
          </button>
          <div class="pc-pop-sep"></div>
          <button type="button" class="pc-pop-item" id="btnPcMenuClearPage">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span>
              <span>현재 필기 지우기</span>
            </span>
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

        <!-- 우상단 [⋯ 더보기] 초간결 1줄 팝오버 -->
        <div class="pc-popover align-right" id="pcMoreSharePopover">
          <button type="button" class="pc-pop-item" id="btnPcMoreStaticLink">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
              <span>필기 링크 복사</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMoreSavePng">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
              <span>이미지 저장 (PNG)</span>
            </span>
          </button>
          <button type="button" class="pc-pop-item" id="btnPcMoreExportModal">
            <span class="pc-pop-item-left">
              <span class="pc-pop-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></span>
              <span>QR · PDF 내보내기</span>
            </span>
          </button>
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

        <!-- 초단축 링크 복사 완료 배너 -->
        <div id="penchatInstantLinkBanner">
          <div class="pc-ilb-top">
            <div style="display:flex;align-items:center;gap:9px;min-width:0;">
              <span class="pc-ilb-check">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <div style="min-width:0;">
                <div class="pc-ilb-title" id="lblPcIlbTitle">공유 링크가 자동 복사되었습니다</div>
                <div class="pc-ilb-sub" id="lblPcIlbSub">penchat.net</div>
              </div>
            </div>
            <button type="button" class="pc-ilb-close" id="btnPcIlbClose" aria-label="닫기">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="pc-ilb-actions" id="pcIlbActions"></div>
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
      `;

      while (wrap.firstElementChild) {
        document.body.appendChild(wrap.firstElementChild);
      }
    }

    _closeAllPenchatPopovers() {
      document.querySelectorAll('.pc-popover.show, .pc-sub-pill-pop.show').forEach(el => el.classList.remove('show'));
      const addBtn = document.getElementById('btnPcAddMedia');
      if (addBtn) addBtn.classList.remove('is-open');
    }

    _togglePenchatPopover(id, anchorEl = null) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasOpen = el.classList.contains('show');
      this._closeAllPenchatPopovers();
      if (!wasOpen) {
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
        this.syncPenchatTopBarState();
        this.showPenchatInstantLinkBanner({
          mode: 'post_live',
          url: '',
          title: '실시간 화면공유가 종료되었습니다',
          subMeta: '방금 상담하며 필기한 전체 페이지를 다시보기 링크로 복사할 수 있습니다'
        });
        const actBox = document.getElementById('pcIlbActions');
        if (actBox) {
          const btnSnap = document.createElement('button');
          btnSnap.type = 'button';
          btnSnap.className = 'pc-ilb-btn is-primary-light';
          btnSnap.innerHTML = '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>방금 필기한 설명 노트 링크 복사</span>';
          btnSnap.onclick = () => this.copyStaticPenchatNoteLink();
          actBox.appendChild(btnSnap);
        }
      };

      document.getElementById('btnPcMoreShare').onclick = (e) => this._togglePenchatPopover('pcMoreSharePopover', e.currentTarget);
      document.getElementById('btnPcIlbClose').onclick = () => this.hidePenchatInstantLinkBanner();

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

      // 녹화 타이머 실시간 갱신 (200ms)
      setInterval(() => {
        if (!this.isAudioRecording) return;
        const lbl = document.getElementById('lblPcRecTimer');
        if (lbl && typeof this.getAudioRecordElapsedMs === 'function') {
          lbl.textContent = this.formatAudioTimeMmSs(this.getAudioRecordElapsedMs());
        }
      }, 200);

      // 좌상단 메뉴 팝오버 액션
      document.getElementById('btnPcMenuNewBoard').onclick = () => {
        this._closeAllPenchatPopovers();
        this._penchatManualThumbPref = null;
        this._penchatBlankBoardStarted = false;
        const btnResetAll = document.getElementById('btnResetPopoverAll');
        if (btnResetAll) btnResetAll.click();
        setTimeout(() => {
          this._penchatManualThumbPref = null;
          this._penchatBlankBoardStarted = false;
          this.refreshPenchatThumbnails();
          this.syncPenchatEmptyGuideUI();
        }, 60);
      };
      document.getElementById('btnPcMenuCloudVault').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnCloud = document.getElementById('btnCloudHub');
        if (btnCloud) btnCloud.click();
      };
      document.getElementById('btnPcMenuBoardStyle').onclick = () => {
        this._closeAllPenchatPopovers();
        if (typeof this.openDrawer === 'function') this.openDrawer('panelStyle');
      };
      document.getElementById('btnPcMenuSettings').onclick = () => {
        this._closeAllPenchatPopovers();
        if (typeof this.openDrawer === 'function') this.openDrawer('panelSettings');
      };
      document.getElementById('btnPcMenuClearPage').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnClear = document.getElementById('btnInkClearAll');
        if (btnClear) btnClear.click();
        this.refreshPenchatThumbnails();
      };

      // 자료추가 팝오버 & 빈 화면 시작 4칸 카드 액션
      const btnPopCam = document.getElementById('btnPcPopCamera');
      if (btnPopCam) btnPopCam.onclick = () => this.triggerPenchatCameraCapture();
      const btnPopPhoto = document.getElementById('btnPcPopPhoto');
      if (btnPopPhoto) btnPopPhoto.onclick = () => this.triggerPenchatPhotoGallery();
      document.getElementById('btnPcPopPaste').onclick = () => this.pasteImageFromClipboardButton();
      document.getElementById('btnPcPopFile').onclick = () => this.triggerPenchatFileOpen();
      document.getElementById('btnPcPopBlank').onclick = () => {
        this._closeAllPenchatPopovers();
        if (!this._penchatBlankBoardStarted && !this.pdfPageBoardData && (!Array.isArray(this.inkStrokes) || this.inkStrokes.length === 0) && (!this.isLessonPlaylistActive || !Array.isArray(this.lessonPlaylistSlides) || this.lessonPlaylistSlides.length <= 1)) {
          this.startPenchatBlankBoard();
          return;
        }
        if (typeof this.appendBlankCanvasToPlaylist === 'function') {
          this.appendBlankCanvasToPlaylist();
          this._penchatManualThumbPref = null;
          this.refreshPenchatThumbnails();
        }
      };

      document.getElementById('btnEmptyPaste').onclick = () => this.pasteImageFromClipboardButton();
      document.getElementById('btnEmptyFile').onclick = () => this.triggerPenchatFileOpen();
      document.getElementById('btnEmptyVault').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnCloud = document.getElementById('btnCloudHub');
        if (btnCloud) btnCloud.click();
      };
      document.getElementById('btnEmptyBlankStart').onclick = () => this.startPenchatBlankBoard();

      // 우상단 더보기 팝오버 액션
      document.getElementById('btnPcMoreStaticLink').onclick = () => this.copyStaticPenchatNoteLink();
      document.getElementById('btnPcMoreSavePng').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnDl = document.getElementById('btnDownload');
        if (btnDl) btnDl.click();
      };
      document.getElementById('btnPcMoreExportModal').onclick = () => {
        this._closeAllPenchatPopovers();
        const btnModal = document.getElementById('btnOpenShareModal');
        if (btnModal) btnModal.click();
      };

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

      // 컬러 도트
      document.querySelectorAll('.pc-color-dot').forEach(dot => {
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
        this._pcResizeTimer = setTimeout(() => this._relayoutCanvasForPenchatChrome(), delayMs);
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

        const guide = document.getElementById('penchatEmptyGuide');
        if (guide && !guide.classList.contains('is-hidden') && !this._isPenchatSwipeMode && !this._isPenchatPanMode && this.activeInkTool !== 'select' && !this._isPenchatClutchHeld && !this.isSpacePressed) {
          this._penchatBlankBoardStarted = true;
          guide.classList.add('is-hidden');
          document.body.classList.remove('pc-empty-board-idle');
          if (typeof this.render === 'function') this.render();
        }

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
