<template>
  <div class="panel-footer-nav">
    <!-- 1. 特色服务保障条 -->
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>服务保障条</span>
        <el-switch v-model="options.showAssurance" size="small" />
      </div>

      <div class="assurance-list" v-if="options.showAssurance !== false">
        <div
          v-for="(item, idx) in options.assurances"
          :key="idx"
          class="assurance-item"
        >
          <el-input v-model="item.code" size="small" placeholder="字" class="code-input" />
          <el-input v-model="item.title" size="small" placeholder="标题" class="title-input" />
          <el-input v-model="item.desc" size="small" placeholder="副标题" class="desc-input" />
          <el-button
            size="small"
            class="action-btn link-btn"
            :type="item.url ? 'primary' : 'default'"
            :plain="!item.url"
            @click="handleSetItemLink(item, '服务保障')"
            @contextmenu.prevent="item.url = ''"
            :title="item.url ? ('已设链接: ' + item.url + ' (点击修改，右键清除)') : '设置跳转链接'"
          >
            <el-icon><Link /></el-icon>
          </el-button>
          <el-button link type="danger" size="small" @click="options.assurances.splice(idx, 1)" title="删除">
            <el-icon><Delete /></el-icon>
          </el-button>
        </div>
        <el-button link type="primary" size="small" @click="handleAddAssurance" style="margin-top: 6px">
          <el-icon><Plus /></el-icon> 添加保障项
        </el-button>
      </div>
    </div>

    <!-- 2. 服务指南与文章分组 -->
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>底部帮助与指南列</span>
        <div class="title-actions">
          <el-switch v-model="options.showGuides" size="small" />
          <el-button v-if="options.showGuides !== false" link type="primary" size="small" @click="handleAddGuideGroup">
            <el-icon><Plus /></el-icon> 添加分组
          </el-button>
        </div>
      </div>

      <div class="guide-groups-list" v-if="options.showGuides !== false">
        <div
          v-for="(group, gIdx) in options.guideGroups"
          :key="gIdx"
          class="guide-group-card"
        >
          <div class="group-header">
            <el-input v-model="group.title" size="small" placeholder="列标题（如：购物指南）" style="width: 160px" />
            <el-button link type="danger" size="small" @click="options.guideGroups.splice(gIdx, 1)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
          <!-- 链接列表 -->
          <div class="group-links">
            <div v-for="(link, lIdx) in group.links" :key="lIdx" class="link-item">
              <el-input v-model="link.text" size="small" placeholder="名称" class="link-title-input" />
              <el-button
                size="small"
                class="action-btn link-btn"
                :type="link.url ? 'primary' : 'default'"
                :plain="!link.url"
                @click="handleSetGuideLink(link)"
                @contextmenu.prevent="link.url = ''"
                :title="link.url ? ('已设链接: ' + link.url + ' (点击修改，右键清除)') : '设置跳转链接'"
              >
                <el-icon><Link /></el-icon>
              </el-button>
              <el-button link type="danger" size="small" @click="group.links.splice(lIdx, 1)" title="删除">
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
            <el-button link type="primary" size="small" @click="group.links.push({ text: '新链接', url: '/article' })">
              + 添加子链接
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. 关于链接、版权与备案 -->
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>关于链接与版权备案</span>
        <el-switch v-model="options.showAbout" size="small" />
      </div>

      <template v-if="options.showAbout !== false">
        <div class="form-item">
          <div class="item-label flex-between">
            <span>关于链接（居中横排）</span>
            <el-button link type="primary" size="small" @click="handleAddAboutLink">
              <el-icon><Plus /></el-icon> 添加
            </el-button>
          </div>
          <div class="assurance-list" v-if="options.aboutLinks?.length">
            <div v-for="(about, aIdx) in options.aboutLinks" :key="aIdx" class="assurance-item">
              <el-input v-model="about.text" size="small" placeholder="链接文案（如：关于我们）" class="desc-input" />
              <el-button
                size="small"
                class="action-btn link-btn"
                :type="about.url ? 'primary' : 'default'"
                :plain="!about.url"
                @click="handleSetItemLink(about, '关于链接')"
                @contextmenu.prevent="about.url = ''"
                :title="about.url ? ('已设链接: ' + about.url) : '设置跳转链接'"
              >
                <el-icon><Link /></el-icon>
              </el-button>
              <el-button link type="danger" size="small" @click="options.aboutLinks.splice(aIdx, 1)" title="删除">
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>
        </div>

        <div class="form-item">
          <span class="item-label">ICP 备案号</span>
          <div class="input-with-action">
            <el-input v-model="options.icpText" size="small" placeholder="浙ICP备XXXXXXXX号-1" class="flex-1" />
            <el-button
              size="small"
              class="action-btn link-btn"
              :type="options.icpLink ? 'primary' : 'default'"
              :plain="!options.icpLink"
              @click="handleSetIcpLink"
              @contextmenu.prevent="options.icpLink = ''"
              :title="options.icpLink ? ('已设链接: ' + options.icpLink + ' (点击修改，右键清除)') : '设置跳转链接'"
            >
              <el-icon><Link /></el-icon>
            </el-button>
          </div>
        </div>

        <div class="form-item">
          <span class="item-label">版权声明文案</span>
          <div class="input-with-action">
            <el-input v-model="options.copyright" size="small" placeholder="Copyright © 2026 Lilishop." class="flex-1" />
            <el-button
              size="small"
              class="action-btn link-btn"
              :type="options.copyrightLink ? 'primary' : 'default'"
              :plain="!options.copyrightLink"
              @click="handleSetCopyrightLink"
              @contextmenu.prevent="options.copyrightLink = ''"
              :title="options.copyrightLink ? ('已设链接: ' + options.copyrightLink + ' (点击修改，右键清除)') : '设置跳转链接'"
            >
              <el-icon><Link /></el-icon>
            </el-button>
          </div>
        </div>
      </template>
    </div>

    <!-- 4. 资质图片区 -->
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>资质图片区</span>
        <el-switch v-model="options.showCerts" size="small" />
      </div>

      <div class="assurance-list" v-if="options.showCerts !== false">
        <div v-for="(cert, cIdx) in options.certs" :key="cIdx" class="assurance-item">
          <el-button
            size="small"
            class="action-btn link-btn"
            :type="cert.img ? 'success' : 'default'"
            plain
            @click="handleSelectCertImg(cert)"
            @contextmenu.prevent="cert.img = ''"
            :title="cert.img ? '已选图片（点击更换，右键清除）' : '选择资质图片（可选）'"
          >
            <el-icon><Picture /></el-icon>
          </el-button>
          <el-input v-model="cert.text" size="small" placeholder="资质文案（如：可信网站）" class="desc-input" />
          <el-button
            size="small"
            class="action-btn link-btn"
            :type="cert.url ? 'primary' : 'default'"
            :plain="!cert.url"
            @click="handleSetItemLink(cert, '资质')"
            @contextmenu.prevent="cert.url = ''"
            :title="cert.url ? ('已设链接: ' + cert.url) : '设置跳转链接'"
          >
            <el-icon><Link /></el-icon>
          </el-button>
          <el-button link type="danger" size="small" @click="options.certs.splice(cIdx, 1)" title="删除">
            <el-icon><Delete /></el-icon>
          </el-button>
        </div>
        <el-button link type="primary" size="small" @click="handleAddCert" style="margin-top: 6px">
          <el-icon><Plus /></el-icon> 添加资质项
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, watch } from 'vue';
import { Plus, Delete, Close, Link, Picture } from '@element-plus/icons-vue';
import { ElMessageBox } from 'element-plus';

const props = defineProps({
  component: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    required: true
  }
});

const openLinkPicker = inject('openLinkPicker', null);
const openImagePicker = inject('openImagePicker', null);

/**
 * 补齐页脚缺失字段，兼容旧页面数据
 */
function ensureDefaults() {
  const o = props.options;
  if (o.showAssurance === undefined) o.showAssurance = true;
  if (o.showGuides === undefined) o.showGuides = true;
  if (o.showAbout === undefined) o.showAbout = true;
  if (o.showCerts === undefined) o.showCerts = true;
  if (!Array.isArray(o.aboutLinks)) o.aboutLinks = [];
  if (!Array.isArray(o.certs)) o.certs = [];
}

watch(() => props.options, ensureDefaults, { immediate: true });

/**
 * 为保障项、关于链接或资质项设置跳转链接
 * @param {Object} item 目标条目
 * @param {string} label 弹窗标题前缀
 */
function handleSetItemLink(item, label) {
  if (openLinkPicker) {
    openLinkPicker(({ url }) => {
      item.url = url;
    });
  } else {
    ElMessageBox.prompt('请输入跳转链接路径（留空则清除链接）：', `设置 [${item.title || item.text || label}] 链接`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: item.url || '',
      inputPattern: /^.*$/
    })
      .then(({ value }) => {
        item.url = (value || '').trim();
      })
      .catch(() => {});
  }
}

function handleSetGuideLink(link) {
  if (openLinkPicker) {
    openLinkPicker(({ url, title }) => {
      link.url = url;
      if (!link.text && title) link.text = title;
    });
  } else {
    ElMessageBox.prompt('请输入跳转链接路径（留空则清除链接）：', `设置 [${link.text || '帮助链接'}] 路径`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: link.url || '',
      inputPattern: /^.*$/
    })
      .then(({ value }) => {
        link.url = (value || '').trim();
      })
      .catch(() => {});
  }
}

function handleAddAssurance() {
  if (!Array.isArray(props.options.assurances)) props.options.assurances = [];
  props.options.assurances.push({ code: '优', title: '品质优选', desc: '放心购物', url: '/article' });
}

function handleAddGuideGroup() {
  if (!Array.isArray(props.options.guideGroups)) props.options.guideGroups = [];
  props.options.guideGroups.push({ title: '新服务指南', links: [{ text: '常见问题', url: '/article' }] });
}

/**
 * 新增一条居中横排的“关于链接”
 */
function handleAddAboutLink() {
  if (!Array.isArray(props.options.aboutLinks)) props.options.aboutLinks = [];
  props.options.aboutLinks.push({ text: '关于我们', url: '/article' });
}

/**
 * 新增一条资质项
 */
function handleAddCert() {
  if (!Array.isArray(props.options.certs)) props.options.certs = [];
  props.options.certs.push({ img: '', text: '可信网站', url: '' });
}

/**
 * 为资质项选择图片
 * @param {Object} cert 资质项
 */
function handleSelectCertImg(cert) {
  if (openImagePicker) {
    openImagePicker((url) => {
      cert.img = url;
    });
  }
}

function handleSetIcpLink() {
  if (openLinkPicker) {
    openLinkPicker(({ url }) => {
      props.options.icpLink = url;
    });
  } else {
    ElMessageBox.prompt('请输入 ICP 备案跳转链接（留空则清除链接）：', '设置 ICP 备案链接', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: props.options.icpLink || 'https://beian.miit.gov.cn/',
      inputPattern: /^.*$/
    })
      .then(({ value }) => {
        props.options.icpLink = (value || '').trim();
      })
      .catch(() => {});
  }
}

function handleSetCopyrightLink() {
  if (openLinkPicker) {
    openLinkPicker(({ url }) => {
      props.options.copyrightLink = url;
    });
  } else {
    ElMessageBox.prompt('请输入版权跳转链接（留空则清除链接）：', '设置版权链接', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: props.options.copyrightLink || '',
      inputPattern: /^.*$/
    })
      .then(({ value }) => {
        props.options.copyrightLink = (value || '').trim();
      })
      .catch(() => {});
  }
}
</script>

<style lang="scss" scoped>
.panel-footer-nav {
  .panel-section {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px dashed #e2e8f0;

    .section-title {
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 12px;

      &.flex-between {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .title-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .form-item {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 12px;

      .item-label {
        font-size: 12px;
        color: #475569;

        &.flex-between {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
      }

      .input-with-action {
        display: flex;
        align-items: center;
        gap: 6px;

        .flex-1 {
          flex: 1;
        }

        .link-btn {
          padding: 0 7px;
          flex-shrink: 0;
        }
      }
    }

    .assurance-list {
      display: flex;
      flex-direction: column;
      gap: 8px;

      .assurance-item {
        display: flex;
        align-items: center;
        gap: 6px;

        .code-input {
          width: 38px;
          flex-shrink: 0;
        }

        .title-input {
          width: 82px;
          flex-shrink: 0;
        }

        .desc-input {
          flex: 1;
          min-width: 0;
        }

        .link-btn {
          padding: 0 7px;
          flex-shrink: 0;
        }
      }
    }

    .guide-groups-list {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .guide-group-card {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 6px;
        padding: 10px;

        .group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .group-links {
          display: flex;
          flex-direction: column;
          gap: 6px;

          .link-item {
            display: flex;
            align-items: center;
            gap: 6px;

            .link-title-input {
              flex: 1;
            }

            .link-btn {
              padding: 0 7px;
              flex-shrink: 0;
            }
          }
        }
      }
    }
  }
}
</style>
